import { os } from '@orpc/server'
import { AnalyzeExpenseRequestSchema, AnalyzeExpenseResponseSchema } from '../components'

export const postXAmzTargetTextractAnalyzeExpense = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Textract.AnalyzeExpense',
    description:
      '<p> <code>AnalyzeExpense</code> synchronously analyzes an input document for financially related relationships between text.</p> <p>Information is returned as <code>ExpenseDocuments</code> and seperated as follows:</p> <ul> <li> <p> <code>LineItemGroups</code>- A data set containing <code>LineItems</code> which store information about the lines of text, such as an item purchased and its price on a receipt.</p> </li> <li> <p> <code>SummaryFields</code>- Contains all other information a receipt, such as header information or the vendors name.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(AnalyzeExpenseRequestSchema)
  .output(AnalyzeExpenseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
