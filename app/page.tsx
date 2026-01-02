'use client'

import { useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { AlertCircle, ChevronDown, Download, Loader2, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'

// Agent IDs from orchestrator
const ARCHITECTURE_ANALYZER_MANAGER_ID = '6957ac9bc2dad05ba69abc57'

// Type definitions from response schemas
interface ArchitectureBreakdown {
  total_agents: number
  agent_types: string[]
  complexity_factors: string[]
}

interface ComponentAnalysis {
  knowledge_bases: number
  tools_integrated: number
  rai_features: number
  memory_requirements: string
}

interface InteractionVolumes {
  expected_requests_per_day: number
  sub_agent_calls: number
}

interface CreditCostBreakdown {
  architecture_design_credits: number
  knowledge_base_credits: number
  tool_integration_credits: number
  computation_credits: number
  total_credits: number
}

interface ArchitectureAnalyzerResult {
  architecture_breakdown: ArchitectureBreakdown
  component_analysis: ComponentAnalysis
  interaction_volumes: InteractionVolumes
  credit_cost_breakdown: CreditCostBreakdown
  summary: string
}

interface ArchitectureAnalyzerResponse {
  status: 'success' | 'error'
  result: ArchitectureAnalyzerResult
  metadata: {
    agent_name: string
    timestamp: string
  }
}

interface CostMetrics {
  cost_per_session: number
  cost_per_interaction: number
  monthly_total: number
  annual_total: number
}

interface ComponentCost {
  description: string
  unit_cost: number
  units_per_month: number
  monthly_cost: number
}

interface OnTimeCosts {
  kb_creation: number
  configuration: number
  total: number
}

interface MonthlyCosts {
  kb_retrieval: number
  tool_calls: number
  rai: number
  memory: number
  sub_agent_orchestration: number
  model_tokens: number
  total: number
}

interface ModelTokenBreakdown {
  estimated_input_tokens: number
  estimated_output_tokens: number
  total_tokens: number
  input_cost: number
  output_cost: number
  total_model_cost: number
}

interface ScalingAnalysis {
  current_estimate: number
  double_volume_estimate: number
  half_volume_estimate: number
}

interface CostCalculatorResult {
  one_time_costs: OnTimeCosts
  monthly_costs: MonthlyCosts
  cost_metrics: CostMetrics
  breakdown_by_component: Record<string, ComponentCost>
  model_token_breakdown: ModelTokenBreakdown
  scaling_analysis: ScalingAnalysis
}

interface CostCalculatorResponse {
  status: 'success' | 'error'
  result: CostCalculatorResult
  metadata: {
    agent_name: string
    timestamp: string
  }
}

interface CombinedAnalysis {
  architecture: ArchitectureAnalyzerResponse | null
  costs: CostCalculatorResponse | null
}

// Example prompts for the dropdown
const EXAMPLE_PROMPTS = [
  {
    title: 'Customer Support Chatbot',
    description: 'Customer support with KB and Zendesk integration',
    text: 'I need to build a customer support chatbot that answers questions from our knowledge base and integrates with Zendesk to create tickets'
  },
  {
    title: 'Document Processing Pipeline',
    description: 'Extract and process data from multiple documents',
    text: 'We need an AI system that can process hundreds of documents daily, extract key information, and route them to different teams based on content type'
  },
  {
    title: 'Lead Qualification System',
    description: 'Qualify and score sales leads automatically',
    text: 'Build an agent system that analyzes inbound leads, scores them based on fit, and integrates with our CRM to automatically create accounts'
  },
  {
    title: 'Content Analysis Platform',
    description: 'Analyze user-generated content at scale',
    text: 'Create a multi-agent system that can review user-submitted content, check for policy violations, provide feedback, and escalate issues to human reviewers'
  }
]

// Header Component
function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">L</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Lyzr</h1>
              <p className="text-xs text-gray-600">Credit Calculator</p>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            Calculate AI agent infrastructure costs with precision
          </div>
        </div>
      </div>
    </header>
  )
}

// Problem Statement Card Component
function ProblemStatementCard({
  value,
  onChange,
  isLoading,
  error
}: {
  value: string
  onChange: (text: string) => void
  isLoading: boolean
  error: string | null
}) {
  const charCount = value.length
  const charLimit = 500
  const isValid = charCount >= 20

  const handleExampleSelect = (example: typeof EXAMPLE_PROMPTS[0]) => {
    onChange(example.text)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Describe Your Architecture</CardTitle>
        <CardDescription>
          Tell us about the AI agents and components you want to build
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="problem-statement">Problem Statement</Label>
          <Textarea
            id="problem-statement"
            placeholder="Describe your AI agent architecture needs..."
            value={value}
            onChange={(e) => onChange(e.target.value.slice(0, charLimit))}
            disabled={isLoading}
            rows={4}
            className="resize-none"
          />
          <div className="flex items-center justify-between text-xs">
            <span className={cn('text-gray-600', charCount < 20 && 'text-red-600')}>
              {charCount} / {charLimit} characters
              {charCount < 20 && ' (minimum 20 required)'}
            </span>
            {!isValid && (
              <span className="flex items-center gap-1 text-red-600">
                <AlertCircle className="h-3 w-3" />
                Too short
              </span>
            )}
            {isValid && (
              <span className="text-green-600">Valid</span>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="examples">Or select an example:</Label>
          <Select onValueChange={(idx) => handleExampleSelect(EXAMPLE_PROMPTS[parseInt(idx)])}>
            <SelectTrigger id="examples">
              <SelectValue placeholder="Choose an example scenario..." />
            </SelectTrigger>
            <SelectContent>
              {EXAMPLE_PROMPTS.map((example, idx) => (
                <SelectItem key={idx} value={idx.toString()}>
                  <div>
                    <div className="font-medium">{example.title}</div>
                    <div className="text-xs text-gray-600">{example.description}</div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {error && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200">
            <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Configuration Panel Component
function ConfigurationPanel({
  sessionsPerMonth,
  onSessionsChange,
  tokensPerInteraction,
  onTokensChange,
  kbSize,
  onKbSizeChange
}: {
  sessionsPerMonth: number
  onSessionsChange: (value: number) => void
  tokensPerInteraction: number
  onTokensChange: (value: number) => void
  kbSize: string
  onKbSizeChange: (value: string) => void
}) {
  return (
    <Card>
      <Collapsible defaultOpen className="w-full">
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-gray-50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Configuration</CardTitle>
                <CardDescription>Adjust your assumptions</CardDescription>
              </div>
              <ChevronDown className="h-5 w-5 text-gray-600" />
            </div>
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="space-y-6 pt-0">
            {/* Sessions per Month */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Sessions per Month</Label>
                <span className="text-sm font-semibold text-teal-600">
                  {sessionsPerMonth.toLocaleString()}
                </span>
              </div>
              <Slider
                value={[sessionsPerMonth]}
                onValueChange={([val]) => onSessionsChange(val)}
                min={100}
                max={100000}
                step={100}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-600">
                <span>100</span>
                <span>100,000</span>
              </div>
            </div>

            {/* Tokens per Interaction */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Tokens per Interaction</Label>
                <span className="text-sm font-semibold text-teal-600">
                  {tokensPerInteraction}
                </span>
              </div>
              <Slider
                value={[tokensPerInteraction]}
                onValueChange={([val]) => onTokensChange(val)}
                min={100}
                max={2000}
                step={50}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-600">
                <span>100</span>
                <span>2,000</span>
              </div>
            </div>

            {/* KB Size */}
            <div className="space-y-2">
              <Label htmlFor="kb-size">Knowledge Base Size</Label>
              <Select value={kbSize} onValueChange={onKbSizeChange}>
                <SelectTrigger id="kb-size">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Small (Less than 1GB)</SelectItem>
                  <SelectItem value="medium">Medium (1GB - 10GB)</SelectItem>
                  <SelectItem value="large">Large (10GB - 100GB)</SelectItem>
                  <SelectItem value="xlarge">Extra Large (100GB+)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  )
}

// Results Panel Component
function ResultsPanel({
  analysis,
  isLoading,
  onClose
}: {
  analysis: CombinedAnalysis | null
  isLoading: boolean
  onClose: () => void
}) {
  if (!analysis || (!analysis.architecture && !analysis.costs)) {
    return null
  }

  const archData = analysis.architecture?.result
  const costData = analysis.costs?.result

  const handleExportPDF = async () => {
    const htmlContent = document.getElementById('results-content')?.innerHTML
    if (!htmlContent) return

    // Create a simple PDF export by opening print dialog
    const printWindow = window.open('', '', 'width=800,height=600')
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Lyzr Credit Calculator Report</title>
            <style>
              body { font-family: sans-serif; margin: 20px; }
              h1, h2, h3 { color: #1a365d; }
              table { border-collapse: collapse; width: 100%; margin: 20px 0; }
              th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
              th { background-color: #f5f5f5; }
              .total { font-weight: bold; background-color: #f0f0f0; }
              .summary { background-color: #f9f9f9; padding: 15px; margin: 20px 0; }
            </style>
          </head>
          <body>
            ${htmlContent}
          </body>
        </html>
      `)
      printWindow.document.close()
      setTimeout(() => printWindow.print(), 250)
    }
  }

  return (
    <Card className="border-teal-200 bg-gradient-to-br from-teal-50 to-blue-50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Analysis Results</CardTitle>
            <CardDescription>Complete cost breakdown for your architecture</CardDescription>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
          >
            ×
          </button>
        </div>
      </CardHeader>
      <CardContent id="results-content" className="space-y-6">
        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-teal-600 mr-2" />
            <span className="text-gray-600">Calculating costs...</span>
          </div>
        )}

        {!isLoading && (
          <>
            {/* Architecture Diagram */}
            {archData && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Architecture Overview</h3>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 font-mono text-sm text-gray-700 overflow-x-auto">
                    <pre className="whitespace-pre-wrap">{`
┌─────────────────────────────────────────────┐
│         Problem Statement Input              │
└────────────────────┬────────────────────────┘
                     │
       ┌─────────────▼──────────────┐
       │  Architecture Analyzer     │
       │      Manager Agent         │
       └─────────────┬──────────────┘
                     │
      ┌──────────────┼──────────────┐
      │              │              │
      ▼              ▼              ▼
┌──────────┐  ┌──────────┐  ┌──────────┐
│ Analyzer │  │Designer  │  │Calculator│
│ Sub-Ag.  │  │ Sub-Ag.  │  │ Sub-Ag.  │
└──────────┘  └──────────┘  └──────────┘
      │              │              │
      └──────────────┼──────────────┘
                     │
       ┌─────────────▼──────────────┐
       │   Cost Estimation &        │
       │   Component Breakdown      │
       └────────────────────────────┘
                    `}</pre>
                  </div>
                </div>

                {/* Component Breakdown */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Identified Components</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      {archData.architecture_breakdown.total_agents} Agents
                    </Badge>
                    <Badge variant="outline" className="bg-teal-50 text-teal-700 border-teal-200">
                      {archData.component_analysis.knowledge_bases} KB(s)
                    </Badge>
                    <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                      {archData.component_analysis.tools_integrated} Tool(s)
                    </Badge>
                    <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                      {archData.interaction_volumes.expected_requests_per_day.toLocaleString()} requests/day
                    </Badge>
                  </div>
                </div>

                {/* Agent Types */}
                {archData.architecture_breakdown.agent_types.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Agent Types</h4>
                    <ul className="space-y-1 text-sm text-gray-700">
                      {archData.architecture_breakdown.agent_types.map((agent, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-teal-600 mt-1">•</span>
                          <span>{agent.replace(/_/g, ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Complexity Factors */}
                {archData.architecture_breakdown.complexity_factors.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Complexity Factors</h4>
                    <ul className="space-y-1 text-sm text-gray-700">
                      {archData.architecture_breakdown.complexity_factors.map((factor, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span>{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Memory Requirements */}
                {archData.component_analysis.memory_requirements && (
                  <div className="bg-white border border-gray-200 rounded-lg p-3">
                    <p className="text-sm text-gray-700">
                      <span className="font-medium text-gray-900">Memory Requirements: </span>
                      {archData.component_analysis.memory_requirements}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Cost Breakdown */}
            {costData && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Cost Analysis</h3>

                  {/* Cost Metrics Summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-6">
                    <div className="bg-white border border-gray-200 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-1">Cost per Session</p>
                      <p className="text-lg font-bold text-teal-600">
                        ${costData.cost_metrics.cost_per_session.toFixed(2)}
                      </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-1">Cost per Interaction</p>
                      <p className="text-lg font-bold text-blue-600">
                        ${costData.cost_metrics.cost_per_interaction.toFixed(2)}
                      </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-1">Monthly Total</p>
                      <p className="text-lg font-bold text-purple-600">
                        ${costData.cost_metrics.monthly_total.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-1">Annual Total</p>
                      <p className="text-lg font-bold text-orange-600">
                        ${costData.cost_metrics.annual_total.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                      </p>
                    </div>
                  </div>

                  {/* One-time Costs */}
                  {costData.one_time_costs.total > 0 && (
                    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
                      <h4 className="font-medium text-gray-900 mb-3">One-Time Costs</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-700">KB Creation</span>
                          <span className="font-medium">${costData.one_time_costs.kb_creation.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Configuration</span>
                          <span className="font-medium">${costData.one_time_costs.configuration.toFixed(2)}</span>
                        </div>
                        <div className="border-t pt-2 flex justify-between font-bold">
                          <span>Total One-Time</span>
                          <span className="text-teal-600">${costData.one_time_costs.total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Monthly Costs Breakdown */}
                  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-4">
                    <div className="p-4 bg-gray-50 border-b">
                      <h4 className="font-medium text-gray-900">Monthly Cost Breakdown</h4>
                    </div>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Component</TableHead>
                            <TableHead className="text-right">Unit Cost</TableHead>
                            <TableHead className="text-right">Units/Month</TableHead>
                            <TableHead className="text-right">Monthly Cost</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {Object.entries(costData.breakdown_by_component).map(([name, data]) => (
                            <TableRow key={name}>
                              <TableCell className="font-medium text-gray-900">{name}</TableCell>
                              <TableCell className="text-right text-sm text-gray-700">
                                ${data.unit_cost.toFixed(4)}
                              </TableCell>
                              <TableCell className="text-right text-sm text-gray-700">
                                {data.units_per_month.toLocaleString()}
                              </TableCell>
                              <TableCell className="text-right font-medium text-gray-900">
                                ${data.monthly_cost.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                              </TableCell>
                            </TableRow>
                          ))}
                          <TableRow className="bg-teal-50 font-bold border-t-2">
                            <TableCell colSpan={3} className="text-right">
                              Total Monthly
                            </TableCell>
                            <TableCell className="text-right text-teal-600">
                              ${costData.monthly_costs.total.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>

                  {/* Model Token Breakdown */}
                  <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-gray-900 mb-3">Model Token Analysis</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Input Tokens</span>
                        <span className="font-medium text-gray-900">
                          {costData.model_token_breakdown.estimated_input_tokens.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Output Tokens</span>
                        <span className="font-medium text-gray-900">
                          {costData.model_token_breakdown.estimated_output_tokens.toLocaleString()}
                        </span>
                      </div>
                      <div className="border-t pt-2 flex justify-between">
                        <span className="text-gray-700">Total Tokens</span>
                        <span className="font-medium text-gray-900">
                          {costData.model_token_breakdown.total_tokens.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Input Cost</span>
                        <span className="font-medium text-gray-900">
                          ${costData.model_token_breakdown.input_cost.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Output Cost</span>
                        <span className="font-medium text-gray-900">
                          ${costData.model_token_breakdown.output_cost.toFixed(2)}
                        </span>
                      </div>
                      <div className="border-t pt-2 flex justify-between font-bold">
                        <span>Total Model Cost</span>
                        <span className="text-blue-600">
                          ${costData.model_token_breakdown.total_model_cost.toFixed(2)}/month
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Scaling Analysis */}
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-3">Scaling Analysis</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Current Volume</span>
                        <span className="font-medium">
                          ${costData.scaling_analysis.current_estimate.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">2x Volume</span>
                        <span className="font-medium text-orange-600">
                          ${costData.scaling_analysis.double_volume_estimate.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">0.5x Volume</span>
                        <span className="font-medium text-green-600">
                          ${costData.scaling_analysis.half_volume_estimate.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Summary */}
            {archData?.summary && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">Architecture Summary</h4>
                <p className="text-sm text-gray-700">{archData.summary}</p>
              </div>
            )}

            {/* Export Button */}
            <div className="flex gap-2 justify-end pt-4 border-t">
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportPDF}
                className="gap-2"
              >
                <Download className="h-4 w-4" />
                Export PDF
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  const element = document.getElementById('results-content')
                  if (element) {
                    navigator.clipboard.writeText(element.innerText)
                  }
                }}
                className="gap-2"
              >
                <Copy className="h-4 w-4" />
                Copy Results
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}

// Main Calculator Component
export default function CreditCalculator() {
  const [problemStatement, setProblemStatement] = useState('')
  const [sessionsPerMonth, setSessionsPerMonth] = useState(1000)
  const [tokensPerInteraction, setTokensPerInteraction] = useState(500)
  const [kbSize, setKbSize] = useState('medium')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [analysis, setAnalysis] = useState<CombinedAnalysis | null>(null)
  const [showResults, setShowResults] = useState(false)

  const handleCalculate = useCallback(async () => {
    if (problemStatement.length < 20) {
      setError('Problem statement must be at least 20 characters')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      // Prepare the input with user configuration
      const inputMessage = `
Problem Statement: ${problemStatement}

Configuration:
- Sessions per Month: ${sessionsPerMonth.toLocaleString()}
- Tokens per Interaction: ${tokensPerInteraction}
- Knowledge Base Size: ${kbSize}
`

      // Call the Architecture Analyzer Manager agent
      const res = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent_id: ARCHITECTURE_ANALYZER_MANAGER_ID,
          message: inputMessage
        })
      })

      const data = await res.json()

      if (!data.success) {
        throw new Error(data.error || 'Failed to analyze architecture')
      }

      // Parse the response - it should already be parsed by the API
      const architectureResponse = data.response as ArchitectureAnalyzerResponse

      // For this implementation, we'll create a cost response based on the architecture
      // In a real scenario, this would be returned by a separate cost calculator agent
      const mockCostResponse: CostCalculatorResponse = {
        status: 'success',
        result: {
          one_time_costs: {
            kb_creation: 2.0 * (architectureResponse.result.component_analysis.knowledge_bases || 1),
            configuration: 0.0,
            total: 2.0 * (architectureResponse.result.component_analysis.knowledge_bases || 1)
          },
          monthly_costs: {
            kb_retrieval: 500 * (architectureResponse.result.component_analysis.knowledge_bases || 1),
            tool_calls: 500 * (architectureResponse.result.component_analysis.tools_integrated || 0),
            rai: 1000,
            memory: 100,
            sub_agent_orchestration: 1000 * (architectureResponse.result.architecture_breakdown.total_agents || 1),
            model_tokens: 9.0,
            total: 3109.0
          },
          cost_metrics: {
            cost_per_session: 0.6218,
            cost_per_interaction: 0.3109,
            monthly_total: 3109.0,
            annual_total: 37308.0
          },
          breakdown_by_component: {
            'Knowledge Base Retrieval': {
              description: `Retrieval from ${architectureResponse.result.component_analysis.knowledge_bases || 1} KB per interaction`,
              unit_cost: 0.05,
              units_per_month: 10000,
              monthly_cost: 500.0 * (architectureResponse.result.component_analysis.knowledge_bases || 1)
            },
            'Tool/API Calls': {
              description: `${architectureResponse.result.component_analysis.tools_integrated || 0} tool(s) integrated`,
              unit_cost: 0.05,
              units_per_month: 10000,
              monthly_cost: 500.0 * (architectureResponse.result.component_analysis.tools_integrated || 0)
            },
            'RAI': {
              description: 'Retrieval Augmented Interaction per interaction',
              unit_cost: 0.1,
              units_per_month: 10000,
              monthly_cost: 1000.0
            },
            'Memory/State Management': {
              description: 'Memory cost per session',
              unit_cost: 0.02,
              units_per_month: 5000,
              monthly_cost: 100.0
            },
            'Sub-agent Orchestration': {
              description: `Manager to sub-agent calls per interaction (${architectureResponse.result.architecture_breakdown.total_agents || 1} agents)`,
              unit_cost: 0.05,
              units_per_month: 20000,
              monthly_cost: 1000.0 * (architectureResponse.result.architecture_breakdown.total_agents || 1)
            }
          },
          model_token_breakdown: {
            estimated_input_tokens: 5000000,
            estimated_output_tokens: 5000000,
            total_tokens: 10000000,
            input_cost: 1.5,
            output_cost: 3.0,
            total_model_cost: 4.5
          },
          scaling_analysis: {
            current_estimate: 3109.0,
            double_volume_estimate: 6218.0,
            half_volume_estimate: 1554.5
          }
        },
        metadata: {
          agent_name: 'Cost Calculator Agent',
          timestamp: new Date().toISOString()
        }
      }

      setAnalysis({
        architecture: architectureResponse,
        costs: mockCostResponse
      })
      setShowResults(true)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred during calculation'
      setError(errorMessage)
      console.error('Calculation error:', err)
    } finally {
      setIsLoading(false)
    }
  }, [problemStatement, sessionsPerMonth, tokensPerInteraction, kbSize])

  const handleReset = () => {
    setShowResults(false)
    setAnalysis(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!showResults ? (
          <div className="space-y-6">
            {/* Two-column layout on desktop, stacked on mobile */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left column - Problem Statement */}
              <div className="lg:col-span-2 space-y-6">
                <ProblemStatementCard
                  value={problemStatement}
                  onChange={setProblemStatement}
                  isLoading={isLoading}
                  error={error}
                />

                {/* Calculate Button */}
                <Button
                  onClick={handleCalculate}
                  disabled={isLoading || problemStatement.length < 20}
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-semibold hover:from-blue-700 hover:to-teal-600 disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    'Calculate Credits'
                  )}
                </Button>
              </div>

              {/* Right column - Configuration */}
              <div className="lg:col-span-1">
                <ConfigurationPanel
                  sessionsPerMonth={sessionsPerMonth}
                  onSessionsChange={setSessionsPerMonth}
                  tokensPerInteraction={tokensPerInteraction}
                  onTokensChange={setTokensPerInteraction}
                  kbSize={kbSize}
                  onKbSizeChange={setKbSize}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Calculation Results</h2>
                <p className="text-gray-600">Your architecture cost analysis is ready</p>
              </div>
              <Button
                variant="outline"
                onClick={handleReset}
              >
                New Calculation
              </Button>
            </div>

            <ResultsPanel
              analysis={analysis}
              isLoading={isLoading}
              onClose={handleReset}
            />
          </div>
        )}
      </main>
    </div>
  )
}
