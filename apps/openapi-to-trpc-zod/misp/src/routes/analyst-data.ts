import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        analystType: AnalystDataTypeSchema,
        analystObjectUUID: UUIDSchema,
        analystObjectType: AnalystObjectTypeSchema,
        body: z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
      }),
    )
    .output(z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalystDataEditAnalystTypeAnalystDataID: t.procedure
    .input(
      z.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: z.xor([AnalystDataIDSchema, UUIDSchema]),
        body: z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
      }),
    )
    .output(z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalystDataDeleteAnalystTypeAnalystDataID: t.procedure
    .input(
      z.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: z.xor([AnalystDataIDSchema, UUIDSchema]),
      }),
    )
    .output(
      z.object({
        message: z
          .string()
          .meta({ examples: ['Analyst Note deleted.'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalystDataIndexAnalystType: t.procedure
    .input(z.object({ analystType: AnalystDataTypeSchema }))
    .output(z.array(z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalystDataViewAnalystTypeAnalystDataID: t.procedure
    .input(
      z.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: z.xor([AnalystDataIDSchema, UUIDSchema]),
      }),
    )
    .output(z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalystDataIndexMinimal: t.procedure
    .input(
      z.object({
        orgc_name: z.xor([OrganisationNameSchema, z.array(OrganisationNameSchema)]).exactOptional(),
      }),
    )
    .output(z.xor([MinimalAnalystDataSchema, MinimalAnalystDataEmptySchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
