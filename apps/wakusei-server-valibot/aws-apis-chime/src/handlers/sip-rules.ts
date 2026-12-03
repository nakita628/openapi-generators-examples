import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'sip-media-application': v.optional(v.pipe(v.string(), v.regex(/.*\S.*/))),
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(99),
        ),
      ),
      'next-token': v.optional(v.pipe(v.string(), v.maxCodePoints(65535))),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('The name of the SIP rule.'),
      ),
      TriggerType: v.pipe(
        v.picklist(['ToPhoneNumber', 'RequestUriHostname']),
        v.description(
          'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
        ),
      ),
      TriggerValue: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description(
          'If <code>TriggerType</code> is <code>RequestUriHostname</code>, the value can be the outbound host name of an Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, the value can be a customer-owned phone number in the E164 format. The <code>SipMediaApplication</code> specified in the <code>SipRule</code> is triggered if the request URI in an incoming SIP request matches the <code>RequestUriHostname</code>, or if the <code>To</code> header in the incoming SIP request matches the <code>ToPhoneNumber</code> value.',
        ),
      ),
      Disabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Enables or disables a rule. You must disable rules before you can delete them.',
          ),
        ),
      ),
      TargetApplications: v.pipe(
        v.pipe(v.array(SipRuleTargetApplicationSchema), v.minLength(1), v.maxLength(25)),
        v.description(
          'List of SIP media applications with priority and AWS Region. Only one SIP application per AWS Region can be used.',
        ),
      ),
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
  .input(v.object({ sipRuleId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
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
    v.object({
      sipRuleId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('The new name for the specified SIP rule.'),
      ),
      Disabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('The new value specified to indicate whether the rule is disabled.'),
        ),
      ),
      TargetApplications: v.optional(
        v.pipe(
          v.pipe(v.array(SipRuleTargetApplicationSchema), v.minLength(1), v.maxLength(25)),
          v.description('The new value of the list of target applications.'),
        ),
      ),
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
  .input(v.object({ sipRuleId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
