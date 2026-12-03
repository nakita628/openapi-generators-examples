import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DateSchema,
  ListNotebookExecutionsOutputSchema,
  NotebookExecutionStatusSchema,
  XmlStringMaxLen256Schema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListNotebookExecutionsRouter = t.router({
  postXAmzTargetElasticMapReduceListNotebookExecutions: t.procedure
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        EditorId: z
          .intersection(
            XmlStringMaxLen256Schema,
            z
              .any()
              .meta({
                description: 'The unique ID of the editor associated with the notebook execution.',
              }),
          )
          .exactOptional(),
        Status: z
          .intersection(
            NotebookExecutionStatusSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The status filter for listing notebook executions.</p> <ul> <li> <p> <code>START_PENDING</code> indicates that the cluster has received the execution request but execution has not begun.</p> </li> <li> <p> <code>STARTING</code> indicates that the execution is starting on the cluster.</p> </li> <li> <p> <code>RUNNING</code> indicates that the execution is being processed by the cluster.</p> </li> <li> <p> <code>FINISHING</code> indicates that execution processing is in the final stages.</p> </li> <li> <p> <code>FINISHED</code> indicates that the execution has completed without error.</p> </li> <li> <p> <code>FAILING</code> indicates that the execution is failing and will not finish successfully.</p> </li> <li> <p> <code>FAILED</code> indicates that the execution failed.</p> </li> <li> <p> <code>STOP_PENDING</code> indicates that the cluster has received a <code>StopNotebookExecution</code> request and the stop is pending.</p> </li> <li> <p> <code>STOPPING</code> indicates that the cluster is in the process of stopping the execution as a result of a <code>StopNotebookExecution</code> request.</p> </li> <li> <p> <code>STOPPED</code> indicates that the execution stopped because of a <code>StopNotebookExecution</code> request.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        From: z
          .intersection(
            DateSchema,
            z
              .any()
              .meta({
                description:
                  'The beginning of time range filter for listing notebook executions. The default is the timestamp of 30 days ago.',
              }),
          )
          .exactOptional(),
        To: z
          .intersection(
            DateSchema,
            z
              .any()
              .meta({
                description:
                  'The end of time range filter for listing notebook executions. The default is the current timestamp.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListNotebookExecutionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
