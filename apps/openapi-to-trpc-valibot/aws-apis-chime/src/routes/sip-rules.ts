import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateSipRuleResponseSchema,
  GetSipRuleResponseSchema,
  ListSipRulesResponseSchema,
  SipRuleTargetApplicationSchema,
  UpdateSipRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sipRulesRouter = t.router({
  getSipRules: t.procedure
    .input(
      v.partial(
        v.object({
          'sip-media-application': v.pipe(v.string(), v.regex(/.*\S.*/)),
          'max-results': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99)),
          'next-token': v.pipe(v.string(), v.maxCodePoints(65535)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListSipRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipRules: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSipRulesSipRuleId: t.procedure
    .input(v.object({ sipRuleId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetSipRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSipRulesSipRuleId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSipRulesSipRuleId: t.procedure
    .input(v.object({ sipRuleId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
