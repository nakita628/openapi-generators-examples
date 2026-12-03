import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPolicyName: t.procedure
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        policyDocument: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(404600)),
          v.description(
            'The JSON document that describes the policy. <b>policyDocument</b> must have a minimum length of 1, with a maximum length of 2048, excluding whitespace.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              '<p>Metadata which can be used to manage the policy.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
            ),
          ),
        ),
      }),
    )
    .output(CreatePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPolicyName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPolicyNameVersion: t.procedure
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
    .output(ListPolicyVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPolicyNameVersion: t.procedure
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        setAsDefault: v.optional(v.boolean()),
        policyDocument: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(404600)),
          v.description(
            'The JSON document that describes the policy. Minimum length of 1. Maximum length of 2048, excluding whitespace.',
          ),
        ),
      }),
    )
    .output(CreatePolicyVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPolicyNameVersionPolicyVersionId: t.procedure
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        policyVersionId: v.pipe(v.string(), v.regex(/[0-9]+/)),
      }),
    )
    .output(GetPolicyVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPolicyNameVersionPolicyVersionId: t.procedure
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        policyVersionId: v.pipe(v.string(), v.regex(/[0-9]+/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesPolicyNameVersionPolicyVersionId: t.procedure
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        policyVersionId: v.pipe(v.string(), v.regex(/[0-9]+/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPolicies: t.procedure
    .input(
      v.partial(
        v.object({
          marker: v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
          pageSize: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          isAscendingOrder: v.boolean(),
        }),
      ),
    )
    .output(ListPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
