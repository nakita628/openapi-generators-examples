import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DateSchema,
  ListNotebookExecutionsOutputSchema,
  NotebookExecutionStatusSchema,
  XmlStringMaxLen256Schema,
} from '../components'

export const postXAmzTargetElasticMapReduceListNotebookExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions',
    description:
      'Provides summaries of all notebook executions. You can filter the list based on multiple criteria such as status, time range, and editor id. Returns a maximum of 50 notebook executions and a marker to track the paging of a longer notebook execution list across multiple <code>ListNotebookExecution</code> calls.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Marker: v.optional(v.string()),
      EditorId: v.optional(
        v.intersect([
          XmlStringMaxLen256Schema,
          v.pipe(
            v.any(),
            v.description('The unique ID of the editor associated with the notebook execution.'),
          ),
        ]),
      ),
      Status: v.optional(
        v.intersect([
          NotebookExecutionStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status filter for listing notebook executions.</p> <ul> <li> <p> <code>START_PENDING</code> indicates that the cluster has received the execution request but execution has not begun.</p> </li> <li> <p> <code>STARTING</code> indicates that the execution is starting on the cluster.</p> </li> <li> <p> <code>RUNNING</code> indicates that the execution is being processed by the cluster.</p> </li> <li> <p> <code>FINISHING</code> indicates that execution processing is in the final stages.</p> </li> <li> <p> <code>FINISHED</code> indicates that the execution has completed without error.</p> </li> <li> <p> <code>FAILING</code> indicates that the execution is failing and will not finish successfully.</p> </li> <li> <p> <code>FAILED</code> indicates that the execution failed.</p> </li> <li> <p> <code>STOP_PENDING</code> indicates that the cluster has received a <code>StopNotebookExecution</code> request and the stop is pending.</p> </li> <li> <p> <code>STOPPING</code> indicates that the cluster is in the process of stopping the execution as a result of a <code>StopNotebookExecution</code> request.</p> </li> <li> <p> <code>STOPPED</code> indicates that the execution stopped because of a <code>StopNotebookExecution</code> request.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      From: v.optional(
        v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The beginning of time range filter for listing notebook executions. The default is the timestamp of 30 days ago.',
            ),
          ),
        ]),
      ),
      To: v.optional(
        v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The end of time range filter for listing notebook executions. The default is the current timestamp.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListNotebookExecutionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
