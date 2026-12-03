import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'sip-media-application?': type('string').and(/.*\S.*/),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 99'),
      'next-token?': type('string').narrow(
        (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the SIP rule.'),
      TriggerType: type("'ToPhoneNumber' | 'RequestUriHostname'").describe(
        'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
      ),
      TriggerValue: type('string')
        .and(/.*\S.*/)
        .describe(
          'If <code>TriggerType</code> is <code>RequestUriHostname</code>, the value can be the outbound host name of an Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, the value can be a customer-owned phone number in the E164 format. The <code>SipMediaApplication</code> specified in the <code>SipRule</code> is triggered if the request URI in an incoming SIP request matches the <code>RequestUriHostname</code>, or if the <code>To</code> header in the incoming SIP request matches the <code>ToPhoneNumber</code> value.',
        ),
      'Disabled?': type('boolean').describe(
        'Enables or disables a rule. You must disable rules before you can delete them.',
      ),
      TargetApplications: type(type(SipRuleTargetApplicationSchema).array())
        .and(type('1 <= unknown[] <= 25'))
        .describe(
          'List of SIP media applications with priority and AWS Region. Only one SIP application per AWS Region can be used.',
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
  .input(type({ sipRuleId: type('string').and(/.*\S.*/) }))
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
    type({
      sipRuleId: type('string').and(/.*\S.*/),
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The new name for the specified SIP rule.'),
      'Disabled?': type('boolean').describe(
        'The new value specified to indicate whether the rule is disabled.',
      ),
      'TargetApplications?': type(type(SipRuleTargetApplicationSchema).array())
        .and(type('1 <= unknown[] <= 25'))
        .describe('The new value of the list of target applications.'),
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
  .input(type({ sipRuleId: type('string').and(/.*\S.*/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
