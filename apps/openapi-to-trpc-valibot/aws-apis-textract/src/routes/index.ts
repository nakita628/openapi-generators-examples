import { initTRPC } from '@trpc/server'
import { XAmzTargetTextractAnalyzeDocumentRouter } from './x-amz-target-textract-analyze-document'
import { XAmzTargetTextractAnalyzeExpenseRouter } from './x-amz-target-textract-analyze-expense'
import { XAmzTargetTextractAnalyzeIDRouter } from './x-amz-target-textract-analyze-id'
import { XAmzTargetTextractDetectDocumentTextRouter } from './x-amz-target-textract-detect-document-text'
import { XAmzTargetTextractGetDocumentAnalysisRouter } from './x-amz-target-textract-get-document-analysis'
import { XAmzTargetTextractGetDocumentTextDetectionRouter } from './x-amz-target-textract-get-document-text-detection'
import { XAmzTargetTextractGetExpenseAnalysisRouter } from './x-amz-target-textract-get-expense-analysis'
import { XAmzTargetTextractGetLendingAnalysisRouter } from './x-amz-target-textract-get-lending-analysis'
import { XAmzTargetTextractGetLendingAnalysisSummaryRouter } from './x-amz-target-textract-get-lending-analysis-summary'
import { XAmzTargetTextractStartDocumentAnalysisRouter } from './x-amz-target-textract-start-document-analysis'
import { XAmzTargetTextractStartDocumentTextDetectionRouter } from './x-amz-target-textract-start-document-text-detection'
import { XAmzTargetTextractStartExpenseAnalysisRouter } from './x-amz-target-textract-start-expense-analysis'
import { XAmzTargetTextractStartLendingAnalysisRouter } from './x-amz-target-textract-start-lending-analysis'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetTextractAnalyzeDocument: XAmzTargetTextractAnalyzeDocumentRouter,
  XAmzTargetTextractAnalyzeExpense: XAmzTargetTextractAnalyzeExpenseRouter,
  XAmzTargetTextractAnalyzeID: XAmzTargetTextractAnalyzeIDRouter,
  XAmzTargetTextractDetectDocumentText: XAmzTargetTextractDetectDocumentTextRouter,
  XAmzTargetTextractGetDocumentAnalysis: XAmzTargetTextractGetDocumentAnalysisRouter,
  XAmzTargetTextractGetDocumentTextDetection: XAmzTargetTextractGetDocumentTextDetectionRouter,
  XAmzTargetTextractGetExpenseAnalysis: XAmzTargetTextractGetExpenseAnalysisRouter,
  XAmzTargetTextractGetLendingAnalysis: XAmzTargetTextractGetLendingAnalysisRouter,
  XAmzTargetTextractGetLendingAnalysisSummary: XAmzTargetTextractGetLendingAnalysisSummaryRouter,
  XAmzTargetTextractStartDocumentAnalysis: XAmzTargetTextractStartDocumentAnalysisRouter,
  XAmzTargetTextractStartDocumentTextDetection: XAmzTargetTextractStartDocumentTextDetectionRouter,
  XAmzTargetTextractStartExpenseAnalysis: XAmzTargetTextractStartExpenseAnalysisRouter,
  XAmzTargetTextractStartLendingAnalysis: XAmzTargetTextractStartLendingAnalysisRouter,
})
