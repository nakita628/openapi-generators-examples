import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.intersect([
        v.partial(v.object({ a: v.string(), b: v.string() })),
        v.partial(v.object({ c: v.string(), d: v.string() })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingAnyOfObject: t.procedure
    .input(
      v.union([
        v.partial(v.object({ a: v.string(), b: v.string() })),
        v.partial(v.object({ c: v.string(), d: v.string() })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingAnyOfPrimitive: t.procedure
    .input(v.union([v.string(), v.pipe(v.number(), v.integer())]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingOneOfObject: t.procedure
    .input(
      v.union([
        v.partial(v.object({ a: v.string(), b: v.string() })),
        v.partial(v.object({ c: v.string(), d: v.string() })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingOneOfPrimitive: t.procedure
    .input(v.union([v.string(), v.pipe(v.number(), v.integer())]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingOneOfObjectRef: t.procedure
    .input(v.union([Object1Schema, Object2Schema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingNestedOneOfObjectRef: t.procedure
    .input(v.partial(v.strictObject({ config: v.union([Object1Schema, Object2Schema]) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingNestedOneOfRef: t.procedure
    .input(v.partial(v.strictObject({ config: v.union([String1Schema, String2Schema]) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingNestedOneOfObjectWithNestedOneOf: t.procedure
    .input(
      v.partial(
        v.strictObject({
          config: v.union([
            Object1Schema,
            Object2Schema,
            v.union([
              v.intersect([CatSchema, v.object({ pet_type: v.literal('Cat') })]),
              v.intersect([DogSchema, v.object({ pet_type: v.literal('Dog') })]),
            ]),
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
