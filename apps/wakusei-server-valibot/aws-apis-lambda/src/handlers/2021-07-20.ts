import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetRuntimeManagementConfigResponseSchema,
  PutRuntimeManagementConfigResponseSchema,
} from '../components'

export const get20210720FunctionsFunctionNameRuntimeManagementConfig = os
  .route({
    method: 'GET',
    path: '/2021-07-20/functions/{FunctionName}/runtime-management-config',
    description:
      'Retrieves the runtime management configuration for a function\'s version. If the runtime update mode is <b>Manual</b>, this includes the ARN of the runtime version and the runtime update mode. If the runtime update mode is <b>Auto</b> or <b>Function update</b>, this includes the runtime update mode and <code>null</code> is returned for the ARN. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html">Runtime updates</a>.',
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
    }),
  )
  .output(GetRuntimeManagementConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put20210720FunctionsFunctionNameRuntimeManagementConfig = os
  .route({
    method: 'PUT',
    path: '/2021-07-20/functions/{FunctionName}/runtime-management-config',
    description:
      'Sets the runtime management configuration for a function\'s version. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html">Runtime updates</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      FunctionName: v.pipe(
        v.string(),
        v.regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(140),
      ),
      Qualifier: v.optional(
        v.pipe(v.string(), v.regex(/(|[a-zA-Z0-9$_-]+)/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
      UpdateRuntimeOn: v.pipe(
        v.picklist(['Auto', 'Manual', 'FunctionUpdate']),
        v.description(
          '<p>Specify the runtime update mode.</p> <ul> <li> <p> <b>Auto (default)</b> - Automatically update to the most recent and secure runtime version using a <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-two-phase">Two-phase runtime version rollout</a>. This is the best choice for most customers to ensure they always benefit from runtime updates.</p> </li> <li> <p> <b>Function update</b> - Lambda updates the runtime of your function to the most recent and secure runtime version when you update your function. This approach synchronizes runtime updates with function deployments, giving you control over when runtime updates are applied and allowing you to detect and mitigate rare runtime update incompatibilities early. When using this setting, you need to regularly update your functions to keep their runtime up-to-date.</p> </li> <li> <p> <b>Manual</b> - You specify a runtime version in your function configuration. The function will use this runtime version indefinitely. In the rare case where a new runtime version is incompatible with an existing function, this allows you to roll back your function to an earlier runtime version. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-rollback">Roll back a runtime version</a>.</p> </li> </ul>',
        ),
      ),
      RuntimeVersionArn: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:(aws[a-zA-Z-]*):lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}::runtime:.+$/,
            ),
            v.minCodePoints(26),
            v.maxCodePoints(2048),
          ),
          v.description(
            "<p>The ARN of the runtime version you want the function to use.</p> <note> <p>This is only required if you're using the <b>Manual</b> runtime update mode.</p> </note>",
          ),
        ),
      ),
    }),
  )
  .output(PutRuntimeManagementConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
