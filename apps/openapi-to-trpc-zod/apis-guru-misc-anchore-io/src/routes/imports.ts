import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ operation_id: z.string() }))
    .output(ImageImportOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImportsImagesOperationId: t.procedure
    .input(z.object({ operation_id: z.string() }))
    .output(ImageImportOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdDockerfile: t.procedure
    .input(z.object({ operation_id: z.string() }))
    .output(ImportContentDigestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdDockerfile: t.procedure
    .input(z.object({ operation_id: z.string() }))
    .output(ImageImportContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdImageConfig: t.procedure
    .input(z.object({ operation_id: z.string() }))
    .output(ImportContentDigestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdImageConfig: t.procedure
    .input(z.object({ operation_id: z.string(), body: z.object({}) }))
    .output(ImageImportContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdManifest: t.procedure
    .input(z.object({ operation_id: z.string() }))
    .output(ImportContentDigestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdManifest: t.procedure
    .input(z.object({ operation_id: z.string(), body: z.object({}) }))
    .output(ImageImportContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdPackages: t.procedure
    .input(z.object({ operation_id: z.string() }))
    .output(ImportContentDigestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdPackages: t.procedure
    .input(
      z.object({
        operation_id: z.string(),
        artifactRelationships: z.array(ImportPackageRelationshipSchema).exactOptional(),
        artifacts: z.array(ImportPackageSchema),
        descriptor: ImportDescriptorSchema.exactOptional(),
        distro: ImportDistributionSchema,
        schema: ImportSchemaSchema.exactOptional(),
        source: ImportSourceSchema,
      }),
    )
    .output(ImageImportContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdParentManifest: t.procedure
    .input(z.object({ operation_id: z.string() }))
    .output(ImportContentDigestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdParentManifest: t.procedure
    .input(z.object({ operation_id: z.string(), body: z.object({}) }))
    .output(ImageImportContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
