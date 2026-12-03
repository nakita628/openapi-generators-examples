import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateSipRuleResponseSchema,
  GetSipRuleResponseSchema,
  ListSipRulesResponseSchema,
  SipRuleTargetApplicationSchema,
  UpdateSipRuleResponseSchema,
} from '../components'

export const getSipRules = os
  .route({
    method: 'GET',
    path: '/sip-rules',
    description: "Lists the SIP rules under the administrator's AWS account.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      'sip-media-application': z
        .string()
        .regex(/.*\S.*/)
        .exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(99),
        )
        .exactOptional(),
      'next-token': z.string().max(65535).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListSipRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSipRules = os
  .route({
    method: 'POST',
    path: '/sip-rules',
    description:
      'Creates a SIP rule which can be used to run a SIP media application as a target for a specific trigger type.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z.string().min(1).max(256).meta({ description: 'The name of the SIP rule.' }),
      TriggerType: z
        .enum(['ToPhoneNumber', 'RequestUriHostname'])
        .meta({
          description:
            'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
        }),
      TriggerValue: z
        .string()
        .regex(/.*\S.*/)
        .meta({
          description:
            'If <code>TriggerType</code> is <code>RequestUriHostname</code>, the value can be the outbound host name of an Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, the value can be a customer-owned phone number in the E164 format. The <code>SipMediaApplication</code> specified in the <code>SipRule</code> is triggered if the request URI in an incoming SIP request matches the <code>RequestUriHostname</code>, or if the <code>To</code> header in the incoming SIP request matches the <code>ToPhoneNumber</code> value.',
        }),
      Disabled: z
        .boolean()
        .meta({
          description:
            'Enables or disables a rule. You must disable rules before you can delete them.',
        })
        .exactOptional(),
      TargetApplications: z
        .array(SipRuleTargetApplicationSchema)
        .min(1)
        .max(25)
        .meta({
          description:
            'List of SIP media applications with priority and AWS Region. Only one SIP application per AWS Region can be used.',
        }),
    }),
  )
  .output(CreateSipRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSipRulesSipRuleId = os
  .route({
    method: 'GET',
    path: '/sip-rules/{sipRuleId}',
    description:
      'Retrieves the details of a SIP rule, such as the rule ID, name, triggers, and target endpoints.',
    successDescription: 'Success',
  })
  .input(z.object({ sipRuleId: z.string().regex(/.*\S.*/) }))
  .output(GetSipRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSipRulesSipRuleId = os
  .route({
    method: 'PUT',
    path: '/sip-rules/{sipRuleId}',
    description: 'Updates the details of the specified SIP rule.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      sipRuleId: z.string().regex(/.*\S.*/),
      Name: z
        .string()
        .min(1)
        .max(256)
        .meta({ description: 'The new name for the specified SIP rule.' }),
      Disabled: z
        .boolean()
        .meta({ description: 'The new value specified to indicate whether the rule is disabled.' })
        .exactOptional(),
      TargetApplications: z
        .array(SipRuleTargetApplicationSchema)
        .min(1)
        .max(25)
        .meta({ description: 'The new value of the list of target applications.' })
        .exactOptional(),
    }),
  )
  .output(UpdateSipRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSipRulesSipRuleId = os
  .route({
    method: 'DELETE',
    path: '/sip-rules/{sipRuleId}',
    description: 'Deletes a SIP rule. You must disable a SIP rule before you can delete it.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ sipRuleId: z.string().regex(/.*\S.*/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
