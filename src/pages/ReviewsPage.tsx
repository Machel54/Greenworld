import { useState } from 'react';
import { reviews } from '@/data/mockData';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, Eye, EyeOff, Flag, MessageSquare } from 'lucide-react';

const ReviewsPage = () => {
  const [reviewList, setReviewList] = useState(reviews);
  const productReviews = reviewList.filter(r => r.type === 'product');
  const serviceReviews = reviewList.filter(r => r.type === 'service');

  const toggleVisibility = (id: string) => {
    setReviewList(prev => prev.map(r => r.id === id ? { ...r, status: r.status === 'visible' ? 'hidden' : 'visible' } : r));
  };

  const renderReview = (r: typeof reviews[0]) => (
    <Card key={r.id} className={r.status === 'hidden' ? 'opacity-50' : ''}>
      <CardContent className="pt-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-medium text-sm">{r.customer}</span>
              <div className="flex">{Array.from({ length: 5 }, (_, i) => <Star key={i} className={`h-3.5 w-3.5 ${i < r.rating ? 'fill-warning text-warning' : 'text-muted'}`} />)}</div>
              {r.status === 'flagged' && <Badge variant="destructive" className="text-[10px]">Flagged</Badge>}
            </div>
            {r.productName && <p className="text-xs text-muted-foreground mb-1">{r.productName}</p>}
            <p className="text-sm">{r.comment}</p>
            <p className="text-xs text-muted-foreground mt-1">{r.date}</p>
          </div>
          <div className="flex gap-1 shrink-0">
            <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => toggleVisibility(r.id)}>
              {r.status === 'hidden' ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            </Button>
            <Button variant="ghost" size="sm" className="h-7 w-7 p-0"><Flag className="h-3.5 w-3.5" /></Button>
            <Button variant="ghost" size="sm" className="h-7 w-7 p-0"><MessageSquare className="h-3.5 w-3.5" /></Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Reviews</h1>
      <Tabs defaultValue="products">
        <TabsList><TabsTrigger value="products">Product Reviews ({productReviews.length})</TabsTrigger><TabsTrigger value="service">Service Feedback ({serviceReviews.length})</TabsTrigger></TabsList>
        <TabsContent value="products"><div className="space-y-3">{productReviews.map(renderReview)}</div></TabsContent>
        <TabsContent value="service"><div className="space-y-3">{serviceReviews.map(renderReview)}</div></TabsContent>
      </Tabs>
    </div>
  );
};

export default ReviewsPage;
