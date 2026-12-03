import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AnalystDataIDSchema,
  AnalystDataTypeSchema,
  AnalystNoteSchema,
  AnalystObjectTypeSchema,
  AnalystOpinionSchema,
  AnalystRelationshipSchema,
  MinimalAnalystDataEmptySchema,
  MinimalAnalystDataSchema,
  OrganisationNameSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const analystDataRouter = t.router({
  postAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analystType: AnalystDataTypeSchema,
          analystObjectUUID: UUIDSchema,
          analystObjectType: AnalystObjectTypeSchema,
          body: Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalystDataEditAnalystTypeAnalystDataID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analystType: AnalystDataTypeSchema,
          analystDataID: Schema.Union([AnalystDataIDSchema, UUIDSchema]),
          body: Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalystDataDeleteAnalystTypeAnalystDataID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analystType: AnalystDataTypeSchema,
          analystDataID: Schema.Union([AnalystDataIDSchema, UUIDSchema]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Analyst Note deleted.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalystDataIndexAnalystType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ analystType: AnalystDataTypeSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalystDataViewAnalystTypeAnalystDataID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analystType: AnalystDataTypeSchema,
          analystDataID: Schema.Union([AnalystDataIDSchema, UUIDSchema]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalystDataIndexMinimal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgc_name: Schema.optionalKey(
            Schema.Union([OrganisationNameSchema, Schema.Array(OrganisationNameSchema)]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MinimalAnalystDataSchema, MinimalAnalystDataEmptySchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
