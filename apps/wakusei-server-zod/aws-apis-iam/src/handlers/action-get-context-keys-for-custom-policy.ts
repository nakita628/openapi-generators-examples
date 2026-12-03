import { os } from '@orpc/server'
import * as z from 'zod'
import { PolicyDocumentTypeSchema } from '../components'

export const getActionGetContextKeysForCustomPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=GetContextKeysForCustomPolicy',
    description:
      '<p>Gets a list of all of the context keys referenced in the input policies. The policies are supplied as a list of one or more strings. To get the context keys from policies associated with an IAM user, group, or role, use <a>GetContextKeysForPrincipalPolicy</a>.</p> <p>Context keys are variables maintained by Amazon Web Services and its services that provide details about the context of an API query request. Context keys can be evaluated by testing against a value specified in an IAM policy. Use <code>GetContextKeysForCustomPolicy</code> to understand what key names and values you must supply when you call <a>SimulateCustomPolicy</a>. Note that all parameters are shown in unencoded form here for clarity but must be URL encoded to be included as a part of a real HTML request.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PolicyInputList: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(PolicyDocumentTypeSchema),
      ),
      Action: z.literal('GetContextKeysForCustomPolicy'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetContextKeysForCustomPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=GetContextKeysForCustomPolicy',
    description:
      '<p>Gets a list of all of the context keys referenced in the input policies. The policies are supplied as a list of one or more strings. To get the context keys from policies associated with an IAM user, group, or role, use <a>GetContextKeysForPrincipalPolicy</a>.</p> <p>Context keys are variables maintained by Amazon Web Services and its services that provide details about the context of an API query request. Context keys can be evaluated by testing against a value specified in an IAM policy. Use <code>GetContextKeysForCustomPolicy</code> to understand what key names and values you must supply when you call <a>SimulateCustomPolicy</a>. Note that all parameters are shown in unencoded form here for clarity but must be URL encoded to be included as a part of a real HTML request.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('GetContextKeysForCustomPolicy'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
