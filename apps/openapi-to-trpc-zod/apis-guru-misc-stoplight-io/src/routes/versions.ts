import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const versionsRouter = t.router({
  postVersionsPublishAnon: t.procedure
    .input(
      z.object({
        specData: z.xor([z.object({}), z.string()]).exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .output(z.object({ url: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionsVersionIdExportFormat: t.procedure
    .input(
      z.object({
        versionId: z.string().default(''),
        format: z
          .enum([
            'oas.json',
            'oas.yaml',
            'raml08.yaml',
            'raml10.yaml',
            'stoplight.json',
            'stoplight.yaml',
          ])
          .default('oas.json'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVersionsVersionIdImport: t.procedure
    .input(
      z.object({
        versionId: z.string(),
        options: z
          .object({
            removeExtraEndpoints: z
              .boolean()
              .meta({ description: 'Default: false.' })
              .exactOptional(),
            removeExtraSchemas: z
              .boolean()
              .meta({ description: 'Default: false.' })
              .exactOptional(),
            removeExtraTextSections: z
              .boolean()
              .meta({ description: 'Default: false.' })
              .exactOptional(),
            removeExtraTraits: z.boolean().meta({ description: 'Default: false.' }).exactOptional(),
          })
          .exactOptional(),
        specData: z.xor([z.object({}), z.string()]).exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.object({
          endpointCount: z.number(),
          format: z.enum(['RAML08', 'RAML10', 'SWAGGER', 'STOPLIGHTX']),
          projectId: z.string(),
          schemaCount: z.number(),
          testCount: z.number(),
          textSectionCount: z.number(),
          traitCount: z.number(),
          versionId: z.string(),
          workspaceId: z.string(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionsVersionIdPublish: t.procedure
    .input(z.object({ versionId: z.string() }))
    .output(z.object({ customDomain: z.string().exactOptional(), url: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVersionsVersionIdUnpublish: t.procedure
    .input(z.object({ versionId: z.string() }))
    .output(z.object({ data: z.object({}).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
