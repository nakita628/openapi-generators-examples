import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CodeSchema,
  FhirConditionSchema,
  FhirEncounterSchema,
  FhirObservationSchema,
  FhirPatientSchema,
  FhirPractitionerSchema,
  LookupTypeSchema,
  PatientManagementSchema,
} from '../components'

const t = initTRPC.create()

export const patientmanagementRouter = t.router({
  getPatientmanagementDiagnoses: t.procedure.output(z.array(CodeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPatientmanagementLookuptypes: t.procedure.output(z.array(LookupTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPatientmanagementValidate: t.procedure.input(PatientManagementSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId: t.procedure
    .input(
      z.object({
        userId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        groupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        identifierId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(PatientManagementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId: t.procedure
    .input(
      z.object({
        userId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        groupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        identifierId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        condition: FhirConditionSchema.exactOptional(),
        encounters: z.array(FhirEncounterSchema).exactOptional(),
        groupCode: z.string().exactOptional(),
        identifier: z.string().exactOptional(),
        observations: z.array(FhirObservationSchema).exactOptional(),
        patient: FhirPatientSchema.exactOptional(),
        practitioners: z.array(FhirPractitionerSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeries: t.procedure
    .input(
      z.object({
        userId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        groupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        identifierId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        condition: FhirConditionSchema.exactOptional(),
        encounters: z.array(FhirEncounterSchema).exactOptional(),
        groupCode: z.string().exactOptional(),
        identifier: z.string().exactOptional(),
        observations: z.array(FhirObservationSchema).exactOptional(),
        patient: FhirPatientSchema.exactOptional(),
        practitioners: z.array(FhirPractitionerSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
