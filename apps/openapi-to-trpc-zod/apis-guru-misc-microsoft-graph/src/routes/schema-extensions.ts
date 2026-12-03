import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphSchemaExtensionCollectionResponseSchema,
  MicrosoftGraphSchemaExtensionSchema,
} from '../components'

const t = initTRPC.create()

export const schemaExtensionsRouter = t.router({
  getSchemaExtensions: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'description',
              'description desc',
              'owner',
              'owner desc',
              'properties',
              'properties desc',
              'status',
              'status desc',
              'targetTypes',
              'targetTypes desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'description', 'owner', 'properties', 'status', 'targetTypes']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSchemaExtensionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSchemaExtensions: t.procedure
    .input(MicrosoftGraphSchemaExtensionSchema)
    .output(MicrosoftGraphSchemaExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaExtensionsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaExtensionsSchemaExtensionId: t.procedure
    .input(
      z.object({
        'schemaExtension-id': z.string(),
        $select: z
          .array(z.enum(['id', 'description', 'owner', 'properties', 'status', 'targetTypes']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSchemaExtensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSchemaExtensionsSchemaExtensionId: t.procedure
    .input(z.object({ 'schemaExtension-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSchemaExtensionsSchemaExtensionId: t.procedure
    .input(
      z.object({ 'schemaExtension-id': z.string(), body: MicrosoftGraphSchemaExtensionSchema }),
    )
    .output(MicrosoftGraphSchemaExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
