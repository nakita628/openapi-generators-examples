import { os } from '@orpc/server'
import * as v from 'valibot'

export const putPrincipalPoliciesPolicyNameXAmznIotPrincipal = os
  .route({
    method: 'PUT',
    path: '/principal-policies/{policyName}#x-amzn-iot-principal',
    description:
      '<p>Attaches the specified policy to the specified principal (certificate or other credential).</p> <p> <b>Note:</b> This action is deprecated and works as expected for backward compatibility, but we won\'t add enhancements. Use <a>AttachPolicy</a> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AttachPrincipalPolicy</a> action.</p>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      policyName: v.pipe(
        v.string(),
        v.regex(/[\w+=,.@-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrincipalPoliciesPolicyNameXAmznIotPrincipal = os
  .route({
    method: 'DELETE',
    path: '/principal-policies/{policyName}#x-amzn-iot-principal',
    description:
      '<p>Removes the specified policy from the specified certificate.</p> <p> <b>Note:</b> This action is deprecated and works as expected for backward compatibility, but we won\'t add enhancements. Use <a>DetachPolicy</a> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DetachPrincipalPolicy</a> action.</p>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      policyName: v.pipe(
        v.string(),
        v.regex(/[\w+=,.@-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
