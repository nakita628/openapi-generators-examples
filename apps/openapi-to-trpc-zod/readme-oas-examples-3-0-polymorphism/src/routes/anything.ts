import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CatSchema,
  DogSchema,
  Object1Schema,
  Object2Schema,
  String1Schema,
  String2Schema,
} from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  postAnythingAllOfObject: t.procedure
    .input(
      z.intersection(
        z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
        z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingAnyOfObject: t.procedure
    .input(
      z.union([
        z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
        z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingAnyOfPrimitive: t.procedure.input(z.union([z.string(), z.int()])).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingOneOfObject: t.procedure
    .input(
      z.xor([
        z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
        z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingOneOfPrimitive: t.procedure.input(z.xor([z.string(), z.int()])).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingOneOfObjectRef: t.procedure
    .input(z.xor([Object1Schema, Object2Schema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingNestedOneOfObjectRef: t.procedure
    .input(z.strictObject({ config: z.xor([Object1Schema, Object2Schema]).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingNestedOneOfRef: t.procedure
    .input(z.strictObject({ config: z.xor([String1Schema, String2Schema]).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingNestedOneOfObjectWithNestedOneOf: t.procedure
    .input(
      z.strictObject({
        config: z
          .xor([
            Object1Schema,
            Object2Schema,
            z.xor([
              z.intersection(CatSchema, z.object({ pet_type: z.literal('Cat') })),
              z.intersection(DogSchema, z.object({ pet_type: z.literal('Dog') })),
            ]),
          ])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
