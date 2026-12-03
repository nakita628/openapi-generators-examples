import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        'sip-media-application': z
          .string()
          .regex(/.*\S.*/)
          .exactOptional(),
        'max-results': z.int().min(1).max(99).exactOptional(),
        'next-token': z.string().max(65535).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSipRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipRules: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSipRulesSipRuleId: t.procedure
    .input(z.object({ sipRuleId: z.string().regex(/.*\S.*/) }))
    .output(GetSipRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSipRulesSipRuleId: t.procedure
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
          .meta({
            description: 'The new value specified to indicate whether the rule is disabled.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSipRulesSipRuleId: t.procedure
    .input(z.object({ sipRuleId: z.string().regex(/.*\S.*/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
