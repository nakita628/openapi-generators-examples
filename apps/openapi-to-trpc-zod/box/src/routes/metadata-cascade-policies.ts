import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MetadataCascadePoliciesSchema, MetadataCascadePolicySchema } from '../components'

const t = initTRPC.create()

export const metadataCascadePoliciesRouter = t.router({
  getMetadataCascadePolicies: t.procedure
    .input(
      z.object({
        folder_id: z.string(),
        owner_enterprise_id: z.string().exactOptional(),
        marker: z.string().exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(MetadataCascadePoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataCascadePolicies: t.procedure
    .input(
      z.object({
        folder_id: z
          .string()
          .meta({
            description:
              'The ID of the folder to apply the policy to. This folder will\nneed to already have an instance of the targeted metadata\ntemplate applied to it.',
            examples: ['1234567'],
          }),
        scope: z
          .enum(['global', 'enterprise'])
          .meta({
            description:
              'The scope of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.',
            examples: ['enterprise'],
          }),
        templateKey: z
          .string()
          .meta({
            description:
              "The key of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
            examples: ['productInfo'],
          }),
      }),
    )
    .output(MetadataCascadePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataCascadePoliciesMetadataCascadePolicyId: t.procedure
    .input(z.object({ metadata_cascade_policy_id: z.string() }))
    .output(MetadataCascadePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataCascadePoliciesMetadataCascadePolicyId: t.procedure
    .input(z.object({ metadata_cascade_policy_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataCascadePoliciesMetadataCascadePolicyIdApply: t.procedure
    .input(
      z.object({
        metadata_cascade_policy_id: z.string(),
        conflict_resolution: z
          .enum(['none', 'overwrite'])
          .meta({
            description:
              'Describes the desired behavior when dealing with the conflict\nwhere a metadata template already has an instance applied\nto a child.\n\n* `none` will preserve the existing value on the file\n* `overwrite` will force-apply the templates values over\n  any existing values.',
            examples: ['none'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
