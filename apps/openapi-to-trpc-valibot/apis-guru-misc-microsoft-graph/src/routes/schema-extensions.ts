import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphSchemaExtensionCollectionResponseSchema,
  MicrosoftGraphSchemaExtensionSchema,
} from '../components'

const t = initTRPC.create()

export const schemaExtensionsRouter = t.router({
  getSchemaExtensions: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist(['id', 'description', 'owner', 'properties', 'status', 'targetTypes']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaExtensionsSchemaExtensionId: t.procedure
    .input(
      v.object({
        'schemaExtension-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'description', 'owner', 'properties', 'status', 'targetTypes']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSchemaExtensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSchemaExtensionsSchemaExtensionId: t.procedure
    .input(v.object({ 'schemaExtension-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSchemaExtensionsSchemaExtensionId: t.procedure
    .input(
      v.object({ 'schemaExtension-id': v.string(), body: MicrosoftGraphSchemaExtensionSchema }),
    )
    .output(MicrosoftGraphSchemaExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
