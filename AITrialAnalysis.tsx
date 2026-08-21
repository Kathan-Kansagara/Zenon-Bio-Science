import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useBreadcrumbs } from '@/contexts/BreadcrumbContext';
import { Sparkles, Loader2, Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function AITrialAnalysis() {
  useBreadcrumbs([{ label: 'Trials', path: '/trials' }, { label: 'AI Trial Analysis' }]);
  
  const [loading, setLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  
  // 1. Where the user data is collected
  const [formData, setFormData] = useState({
    crop: '',
    status: '',
    yieldVal: '',
    rating: '',
    application: '',
    quantity: '',
    location: '',
    successStatus: '',
    observations: ''
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAnalyze = () => {
    if (!formData.crop) return;
    setLoading(true);
    setAiResponse(null);

    // 2. Where the prompt is created
    // The prompt is structured clearly for Prompt Engineering demonstration.
    const promptTemplate = `You are an agricultural trial analysis assistant for Zenon BioScience. Analyze the following crop trial information and provide a concise professional report.

Crop/Product: ${formData.crop}
Yield: ${formData.yieldVal}
Rating: ${formData.rating}
Application: ${formData.application}
Quantity Used: ${formData.quantity}
Location: ${formData.location}
Success Status: ${formData.successStatus}
Field Observations: ${formData.observations}

Provide:
1. Trial Summary
2. Performance Analysis
3. Key Observations
4. Possible Issues
5. Recommendation
6. Suggested Next Action

Do not invent missing information. Base the analysis only on the provided data.`;

    // 3. Where the LLM is called
    // Since there's no live LLM configured for this demo, we simulate a response 
    // that matches the structure requested by the prompt template.
    setTimeout(() => {
      const simulatedResponse = `
**1. Trial Summary**
The trial for **${formData.crop}** was conducted in **${formData.location || 'Unknown'}** using **${formData.application || 'Standard'}** application (${formData.quantity || 'N/A'}). The overall status is recorded as **${formData.successStatus || 'Pending'}** with a yield of **${formData.yieldVal || 'N/A'}** and a rating of **${formData.rating || 'N/A'}**.

**2. Performance Analysis**
Based on the provided data, the trial demonstrates ${formData.successStatus === 'Success' ? 'favorable' : 'suboptimal'} results. The yield of ${formData.yieldVal} indicates ${formData.successStatus === 'Success' ? 'good efficacy of the product' : 'room for improvement in the application or environmental conditions'}.

**3. Key Observations**
* ${formData.observations || 'No specific field observations were provided.'}

**4. Possible Issues**
* Potential inconsistencies in ${formData.application || 'application'} coverage.
* ${formData.successStatus === 'Failure' ? 'Environmental stressors or incorrect dosage might have negatively impacted the results.' : 'No major issues observed, though monitoring should continue.'}

**5. Recommendation**
${formData.successStatus === 'Success' ? 'Proceed with large-scale deployment or further testing in similar climatic conditions.' : 'Re-evaluate the application method and quantity. Consider a controlled re-trial with modified parameters.'}

**6. Suggested Next Action**
Schedule a follow-up review with the agronomist team to finalize the report and plan the next phase of trials.
      `.trim();
      
      setAiResponse(simulatedResponse);
      setLoading(false);
      
      // Log the prompt to console for demonstration purposes
      console.log("=== PROMPT SENT TO LLM ===");
      console.log(promptTemplate);
      console.log("==========================");
    }, 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2">
          <Sparkles className="h-8 w-8 text-primary" />
          AI-Powered Trial Analysis
        </h1>
        <p className="text-muted-foreground">
          Use Prompt Engineering to generate an automated, intelligent analysis of your crop trial data.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle>Trial Information</CardTitle>
            <CardDescription>Enter the trial details below for AI analysis.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="crop">Crop/Product Name <span className="text-destructive">*</span></Label>
                <Input 
                  id="crop" 
                  placeholder="e.g. Tomato / ZenGrow" 
                  value={formData.crop}
                  onChange={(e) => handleChange('crop', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Trial Status</Label>
                <Select value={formData.status} onValueChange={(v) => handleChange('status', v)}>
                  <SelectTrigger id="status"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Draft">Draft</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="yield">Yield</Label>
                <Input 
                  id="yield" 
                  placeholder="e.g. 500 kg/acre" 
                  value={formData.yieldVal}
                  onChange={(e) => handleChange('yieldVal', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="rating">Trial Rating</Label>
                <Select value={formData.rating} onValueChange={(v) => handleChange('rating', v)}>
                  <SelectTrigger id="rating"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Excellent">Excellent</SelectItem>
                    <SelectItem value="Good">Good</SelectItem>
                    <SelectItem value="Average">Average</SelectItem>
                    <SelectItem value="Poor">Poor</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="application">Application Used</Label>
                <Select value={formData.application} onValueChange={(v) => handleChange('application', v)}>
                  <SelectTrigger id="application"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Drip">Drip</SelectItem>
                    <SelectItem value="Irrigation">Irrigation</SelectItem>
                    <SelectItem value="Spray">Spray</SelectItem>
                    <SelectItem value="Soil Application">Soil Application</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity Used</Label>
                <Input 
                  id="quantity" 
                  placeholder="e.g. 2 Liters" 
                  value={formData.quantity}
                  onChange={(e) => handleChange('quantity', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input 
                  id="location" 
                  placeholder="e.g. Plot A, North Farm" 
                  value={formData.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="successStatus">Success/Failure Status</Label>
                <Select value={formData.successStatus} onValueChange={(v) => handleChange('successStatus', v)}>
                  <SelectTrigger id="successStatus"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Success">Success</SelectItem>
                    <SelectItem value="Failure">Failure</SelectItem>
                    <SelectItem value="Inconclusive">Inconclusive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="observations">Field Observations</Label>
              <Textarea 
                id="observations" 
                placeholder="Describe any visible effects, pest issues, weather impacts..." 
                className="min-h-[100px]"
                value={formData.observations}
                onChange={(e) => handleChange('observations', e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button 
              onClick={handleAnalyze} 
              disabled={loading || !formData.crop}
              className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
            >
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Analyze Trial
            </Button>
          </CardFooter>
        </Card>

        {/* Output Section */}
        <div className="space-y-6">
          <Alert className="bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-800">
            <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <AlertTitle className="text-blue-800 dark:text-blue-300">Prompt Engineering Demo</AlertTitle>
            <AlertDescription className="text-blue-700 dark:text-blue-400/80 text-sm">
              This feature demonstrates how structured prompting can be used to generate actionable insights from raw agricultural data. Check the browser console to see the exact prompt sent to the LLM.
            </AlertDescription>
          </Alert>

          <Card className="h-[calc(100%-80px)]">
            <CardHeader>
              <CardTitle>AI Recommendation</CardTitle>
              <CardDescription>
                Automated analysis based on provided trial data.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* 4. Where the AI response is displayed */}
              {!aiResponse && !loading && (
                <div className="h-full min-h-[250px] flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed rounded-lg p-6">
                  <Sparkles className="h-8 w-8 mb-4 text-muted-foreground/50" />
                  <p>Fill out the form and click "Analyze Trial" to generate insights.</p>
                </div>
              )}
              
              {loading && (
                <div className="h-full min-h-[250px] flex flex-col items-center justify-center space-y-4">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="text-sm text-muted-foreground animate-pulse">Analyzing trial data with AI...</p>
                </div>
              )}

              {aiResponse && !loading && (
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  {aiResponse.split('\n').map((paragraph, idx) => (
                    <p key={idx} dangerouslySetInnerHTML={{ 
                      __html: paragraph
                        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                        .replace(/^\* (.*)/g, '<li>$1</li>')
                    }} />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
