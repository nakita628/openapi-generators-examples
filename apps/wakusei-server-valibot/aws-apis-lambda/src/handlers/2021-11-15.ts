import { os } from '@orpc/server'
import * as v from 'valibot'
import { InvokeWithResponseStreamResponseSchema } from '../components'

export const post20211115FunctionsFunctionNameResponseStreamingInvocations = os
  .route({
    method: 'POST',
    path: '/2021-11-15/functions/{FunctionName}/response-streaming-invocations',
    description:
      '<p>Configure your Lambda functions to stream response payloads back to clients. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-response-streaming.html">Configuring a Lambda function to stream responses</a>.</p> <p>This operation requires permission for the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_awslambda.html">lambda:InvokeFunction</a> action. For details on how to set up permissions for cross-account invocations, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html#permissions-resource-xaccountinvoke">Granting function access to other accounts</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      FunctionName: v.pipe(
        v.string(),
        v.regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(170),
      ),
      Qualifier: v.optional(
        v.pipe(v.string(), v.regex(/(|[a-zA-Z0-9$_-]+)/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
      Payload: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
          ),
        ),
      ),
    }),
  )
  .output(InvokeWithResponseStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
