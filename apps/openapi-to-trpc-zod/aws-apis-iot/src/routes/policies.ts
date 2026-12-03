import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreatePolicyResponseSchema,
  CreatePolicyVersionResponseSchema,
  GetPolicyResponseSchema,
  GetPolicyVersionResponseSchema,
  ListPoliciesResponseSchema,
  ListPolicyVersionsResponseSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const policiesRouter = t.router({
  getPoliciesPolicyName: t.procedure
    .input(
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(GetPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPolicyName: t.procedure
    .input(
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        policyDocument: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(404600)
          .meta({
            description:
              'The JSON document that describes the policy. <b>policyDocument</b> must have a minimum length of 1, with a maximum length of 2048, excluding whitespace.',
          }),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>Metadata which can be used to manage the policy.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          })
          .exactOptional(),
      }),
    )
    .output(CreatePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPolicyName: t.procedure
    .input(
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPolicyNameVersion: t.procedure
    .input(
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(ListPolicyVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPolicyNameVersion: t.procedure
    .input(
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        setAsDefault: z.boolean().exactOptional(),
        policyDocument: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(404600)
          .meta({
            description:
              'The JSON document that describes the policy. Minimum length of 1. Maximum length of 2048, excluding whitespace.',
          }),
      }),
    )
    .output(CreatePolicyVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPolicyNameVersionPolicyVersionId: t.procedure
    .input(
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        policyVersionId: z.string().regex(/[0-9]+/),
      }),
    )
    .output(GetPolicyVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPolicyNameVersionPolicyVersionId: t.procedure
    .input(
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        policyVersionId: z.string().regex(/[0-9]+/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesPolicyNameVersionPolicyVersionId: t.procedure
    .input(
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        policyVersionId: z.string().regex(/[0-9]+/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPolicies: t.procedure
    .input(
      z.object({
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        pageSize: z.int().min(1).max(250).exactOptional(),
        isAscendingOrder: z.boolean().exactOptional(),
      }),
    )
    .output(ListPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
