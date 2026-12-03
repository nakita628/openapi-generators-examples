import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteObjectResponseSchema,
  DescribeObjectResponseSchema,
  GetObjectResponseSchema,
  ListItemsResponseSchema,
  PutObjectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Path: Schema.String.check(
            Schema.isPattern(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 900, {
              expected: 'a string of at most 900 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Path: Schema.String.check(
            Schema.isPattern(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 900, {
              expected: 'a string of at most 900 characters',
            }),
          ),
          Body: Schema.String.annotate({ description: 'The bytes to be stored. ' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutObjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Path: Schema.String.check(
            Schema.isPattern(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 900, {
              expected: 'a string of at most 900 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteObjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Path: Schema.String.check(
            Schema.isPattern(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 900, {
              expected: 'a string of at most 900 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeObjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Path: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\/?(?:[A-Za-z0-9_\.\-\~]+\/){0,10}(?:[A-Za-z0-9_\.\-\~]+)?\/?/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 900, {
                expected: 'a string of at most 900 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListItemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
