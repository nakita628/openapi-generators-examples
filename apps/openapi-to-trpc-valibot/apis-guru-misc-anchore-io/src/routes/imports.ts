import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ImageImportContentResponseSchema,
  ImageImportOperationSchema,
  ImageImportsSchema,
  ImportContentDigestListSchema,
  ImportDescriptorSchema,
  ImportDistributionSchema,
  ImportPackageRelationshipSchema,
  ImportPackageSchema,
  ImportSchemaSchema,
  ImportSourceSchema,
} from '../components'

const t = initTRPC.create()

export const importsRouter = t.router({
  getImportsImages: t.procedure.output(ImageImportsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postImportsImages: t.procedure.output(ImageImportOperationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getImportsImagesOperationId: t.procedure
    .input(v.object({ operation_id: v.string() }))
    .output(ImageImportOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImportsImagesOperationId: t.procedure
    .input(v.object({ operation_id: v.string() }))
    .output(ImageImportOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdDockerfile: t.procedure
    .input(v.object({ operation_id: v.string() }))
    .output(ImportContentDigestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdDockerfile: t.procedure
    .input(v.object({ operation_id: v.string() }))
    .output(ImageImportContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdImageConfig: t.procedure
    .input(v.object({ operation_id: v.string() }))
    .output(ImportContentDigestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdImageConfig: t.procedure
    .input(v.object({ operation_id: v.string(), body: v.object({}) }))
    .output(ImageImportContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdManifest: t.procedure
    .input(v.object({ operation_id: v.string() }))
    .output(ImportContentDigestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdManifest: t.procedure
    .input(v.object({ operation_id: v.string(), body: v.object({}) }))
    .output(ImageImportContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdPackages: t.procedure
    .input(v.object({ operation_id: v.string() }))
    .output(ImportContentDigestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdPackages: t.procedure
    .input(
      v.object({
        operation_id: v.string(),
        artifactRelationships: v.optional(v.array(ImportPackageRelationshipSchema)),
        artifacts: v.array(ImportPackageSchema),
        descriptor: v.optional(ImportDescriptorSchema),
        distro: ImportDistributionSchema,
        schema: v.optional(ImportSchemaSchema),
        source: ImportSourceSchema,
      }),
    )
    .output(ImageImportContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdParentManifest: t.procedure
    .input(v.object({ operation_id: v.string() }))
    .output(ImportContentDigestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdParentManifest: t.procedure
    .input(v.object({ operation_id: v.string(), body: v.object({}) }))
    .output(ImageImportContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
