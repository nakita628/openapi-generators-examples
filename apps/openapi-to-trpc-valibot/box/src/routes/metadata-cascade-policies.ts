import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MetadataCascadePoliciesSchema, MetadataCascadePolicySchema } from '../components'

const t = initTRPC.create()

export const metadataCascadePoliciesRouter = t.router({
  getMetadataCascadePolicies: t.procedure
    .input(
      v.object({
        folder_id: v.string(),
        owner_enterprise_id: v.optional(v.string()),
        marker: v.optional(v.string()),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
      }),
    )
    .output(MetadataCascadePoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataCascadePolicies: t.procedure
    .input(
      v.object({
        folder_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the folder to apply the policy to. This folder will\nneed to already have an instance of the targeted metadata\ntemplate applied to it.',
          ),
          v.metadata({ examples: ['1234567'] }),
        ),
        scope: v.pipe(
          v.picklist(['global', 'enterprise']),
          v.description(
            'The scope of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.',
          ),
          v.metadata({ examples: ['enterprise'] }),
        ),
        templateKey: v.pipe(
          v.string(),
          v.description(
            "The key of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
          ),
          v.metadata({ examples: ['productInfo'] }),
        ),
      }),
    )
    .output(MetadataCascadePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataCascadePoliciesMetadataCascadePolicyId: t.procedure
    .input(v.object({ metadata_cascade_policy_id: v.string() }))
    .output(MetadataCascadePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataCascadePoliciesMetadataCascadePolicyId: t.procedure
    .input(v.object({ metadata_cascade_policy_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataCascadePoliciesMetadataCascadePolicyIdApply: t.procedure
    .input(
      v.object({
        metadata_cascade_policy_id: v.string(),
        conflict_resolution: v.pipe(
          v.picklist(['none', 'overwrite']),
          v.description(
            'Describes the desired behavior when dealing with the conflict\nwhere a metadata template already has an instance applied\nto a child.\n\n* `none` will preserve the existing value on the file\n* `overwrite` will force-apply the templates values over\n  any existing values.',
          ),
          v.metadata({ examples: ['none'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
