'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Sparkles, ShoppingBag, Send, Loader2, RefreshCcw } from 'lucide-react';
import { aiStyleAdvisor, AIStyleAdvisorOutput } from '@/ai/flows/ai-style-advisor-flow';
import { toast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

export default function AdvisorPage() {
  const [occasion, setOccasion] = useState('');
  const [preferences, setPreferences] = useState('');
  const [currentItems, setCurrentItems] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AIStyleAdvisorOutput | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    try {
      const response = await aiStyleAdvisor({
        occasion,
        preferences,
        currentItems
      });
      setResult(response);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Advisor Error",
        description: "There was a problem getting your style recommendations. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setOccasion('');
    setPreferences('');
    setCurrentItems('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 py-12 container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12 space-y-4">
          <Badge variant="outline" className="px-4 py-1 text-accent border-accent/30 bg-accent/5">AI Powered</Badge>
          <h1 className="text-4xl md:text-6xl font-headline font-bold">Kyvy AI Style Advisor</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Let our advanced AI help you curate the perfect look or find the ideal items for any occasion.
          </p>
        </div>

        {!result ? (
          <Card className="bg-card border-border shadow-2xl">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" /> Get Personalized Recommendations
              </CardTitle>
              <CardDescription>Tell us about your needs and we'll generate custom styling advice.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">What's the occasion?</label>
                  <Input 
                    placeholder="e.g. Formal business meeting, weekend getaway, evening date..." 
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="bg-secondary border-none h-12"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Your Style Preferences</label>
                  <Textarea 
                    placeholder="e.g. Minimalist, monochrome, comfortable but tailored, rugged..." 
                    value={preferences}
                    onChange={(e) => setPreferences(e.target.value)}
                    className="bg-secondary border-none min-h-[100px]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Existing Items (Optional)</label>
                  <Textarea 
                    placeholder="List items you already have that you want to incorporate..." 
                    value={currentItems}
                    onChange={(e) => setCurrentItems(e.target.value)}
                    className="bg-secondary border-none min-h-[80px]"
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full bg-accent hover:bg-accent/90 h-14 text-lg font-bold gap-3"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Consulting Expert Stylist...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Get Recommendations
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-headline font-bold">Your Style Guide</h2>
              <Button variant="outline" onClick={handleReset} className="gap-2">
                <RefreshCcw className="w-4 h-4" /> Start Over
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {result.recommendations.map((rec, idx) => (
                <Card key={idx} className="bg-card border-border overflow-hidden flex flex-col h-full">
                  <CardHeader className="bg-secondary/30 pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <Badge className={rec.type === 'outfit' ? "bg-accent" : "bg-primary"}>
                        {rec.type.toUpperCase()}
                      </Badge>
                    </div>
                    <CardTitle className="font-headline text-xl">{rec.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6 flex-1 flex flex-col">
                    <div className="space-y-4 flex-1">
                      <p className="text-sm text-muted-foreground leading-relaxed">{rec.description}</p>
                      
                      {rec.items && rec.items.length > 0 && (
                        <div className="space-y-2 bg-secondary/20 p-4 rounded-lg">
                          <h4 className="text-xs font-bold uppercase tracking-widest text-accent">Outfit Components</h4>
                          <ul className="space-y-3">
                            {rec.items.map((item, i) => (
                              <li key={i} className="text-sm">
                                <span className="font-semibold block">{item.itemName}</span>
                                <span className="text-xs text-muted-foreground">{item.itemDescription}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="bg-accent/5 p-4 rounded-lg border border-accent/10">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-2">Stylist Reasoning</h4>
                        <p className="text-xs italic text-muted-foreground">{rec.reasoning}</p>
                      </div>
                    </div>
                    
                    <Button className="w-full mt-6 gap-2" variant="secondary">
                      View Matching Products <ShoppingBag className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}