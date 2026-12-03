import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollectionResponseWithTotalUrlMappingForwardPagingSchema,
  UrlMappingCreateRequestBodySchema,
  UrlMappingSchema,
} from '../components'

const t = initTRPC.create()

export const cmsRouter = t.router({
  getCmsUrlRedirects202609: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalUrlMappingForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsUrlRedirects202609: t.procedure
    .input(UrlMappingCreateRequestBodySchema)
    .output(UrlMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsUrlRedirects202609UrlMappings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCmsUrlRedirects202609UrlMappings: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCmsUrlRedirects202609UrlMappingsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsUrlRedirects202609UrlMappingsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsUrlRedirects202609UrlRedirectId: t.procedure
    .input(z.object({ urlRedirectId: z.string().meta({ examples: [null] }) }))
    .output(UrlMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsUrlRedirects202609UrlRedirectId: t.procedure
    .input(z.object({ urlRedirectId: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCmsUrlRedirects202609UrlRedirectId: t.procedure
    .input(
      z.object({
        urlRedirectId: z.string().meta({ examples: [null] }),
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the URL mapping was initially created.',
            examples: [null],
          }),
        destination: z
          .string()
          .meta({
            description:
              'The destination URL, where the target URL should be redirected if it matches the `routePrefix`.',
            examples: [null],
          }),
        id: z
          .string()
          .meta({ description: 'The unique ID of this URL redirect.', examples: [null] }),
        isMatchFullUrl: z
          .boolean()
          .meta({
            description:
              'Whether the `routePrefix` should match on the entire URL, including the domain.',
            examples: [null],
          }),
        isMatchQueryString: z
          .boolean()
          .meta({
            description:
              'Whether the `routePrefix` should match on the entire URL path, including the query string.',
            examples: [null],
          }),
        isOnlyAfterNotFound: z
          .boolean()
          .meta({
            description:
              "Whether the URL redirect mapping should apply only if a live page on the URL isn't found. If False, the URL redirect mapping will take precedence over any existing page.",
            examples: [null],
          }),
        isPattern: z
          .boolean()
          .meta({
            description: 'Whether the `routePrefix` should match based on pattern.',
            examples: [null],
          }),
        isProtocolAgnostic: z
          .boolean()
          .meta({
            description: 'Whether the `routePrefix` should match both HTTP and HTTPS protocols.',
            examples: [null],
          }),
        isTrailingSlashOptional: z
          .boolean()
          .meta({ description: 'Whether a trailing slash will be ignored.', examples: [null] }),
        precedence: z
          .int32()
          .meta({
            description:
              'Used to prioritize URL redirection. If a given URL matches more than one redirect, the one with the **lower** precedence will be used.',
            examples: [null],
          }),
        redirectStyle: z
          .int32()
          .meta({
            description:
              'The type of redirect to create. Options include: 301 (permanent), 302 (temporary), or 305 (proxy). Find more details [here](https://knowledge.hubspot.com/cos-general/how-to-redirect-a-hubspot-page).',
            examples: [null],
          }),
        routePrefix: z
          .string()
          .meta({
            description: 'The target incoming URL, path, or pattern to match for redirection.',
            examples: [null],
          }),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the URL mapping was last modified.',
            examples: [null],
          }),
      }),
    )
    .output(UrlMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
