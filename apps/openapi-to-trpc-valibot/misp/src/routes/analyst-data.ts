import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        analystType: AnalystDataTypeSchema,
        analystObjectUUID: UUIDSchema,
        analystObjectType: AnalystObjectTypeSchema,
        body: v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
      }),
    )
    .output(v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalystDataEditAnalystTypeAnalystDataID: t.procedure
    .input(
      v.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: v.union([AnalystDataIDSchema, UUIDSchema]),
        body: v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
      }),
    )
    .output(v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalystDataDeleteAnalystTypeAnalystDataID: t.procedure
    .input(
      v.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: v.union([AnalystDataIDSchema, UUIDSchema]),
      }),
    )
    .output(
      v.partial(
        v.object({
          message: v.pipe(v.string(), v.metadata({ examples: ['Analyst Note deleted.'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalystDataIndexAnalystType: t.procedure
    .input(v.object({ analystType: AnalystDataTypeSchema }))
    .output(v.array(v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalystDataViewAnalystTypeAnalystDataID: t.procedure
    .input(
      v.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: v.union([AnalystDataIDSchema, UUIDSchema]),
      }),
    )
    .output(v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalystDataIndexMinimal: t.procedure
    .input(
      v.partial(
        v.object({ orgc_name: v.union([OrganisationNameSchema, v.array(OrganisationNameSchema)]) }),
      ),
    )
    .output(v.union([MinimalAnalystDataSchema, MinimalAnalystDataEmptySchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
