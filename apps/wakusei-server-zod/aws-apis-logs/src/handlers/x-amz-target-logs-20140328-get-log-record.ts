import { os } from '@orpc/server'
import { GetLogRecordRequestSchema, GetLogRecordResponseSchema } from '../components'

export const postXAmzTargetLogs20140328GetLogRecord = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.GetLogRecord',
    description:
      '<p>Retrieves all of the fields and values of a single log event. All fields are retrieved, even if the original query that produced the <code>logRecordPointer</code> retrieved only a subset of fields. Fields are returned as field name/field value pairs.</p> <p>The full unparsed log event is returned within <code>@message</code>.</p>',
    successDescription: 'Success',
  })
  .input(GetLogRecordRequestSchema)
  .output(GetLogRecordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
