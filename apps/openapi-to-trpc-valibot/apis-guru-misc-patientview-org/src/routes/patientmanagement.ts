import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getPatientmanagementDiagnoses: t.procedure.output(v.array(CodeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPatientmanagementLookuptypes: t.procedure.output(v.array(LookupTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPatientmanagementValidate: t.procedure.input(PatientManagementSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        groupId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        identifierId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(PatientManagementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        groupId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        identifierId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        condition: v.optional(FhirConditionSchema),
        encounters: v.optional(v.array(FhirEncounterSchema)),
        groupCode: v.optional(v.string()),
        identifier: v.optional(v.string()),
        observations: v.optional(v.array(FhirObservationSchema)),
        patient: v.optional(FhirPatientSchema),
        practitioners: v.optional(v.array(FhirPractitionerSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeries: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        groupId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        identifierId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        condition: v.optional(FhirConditionSchema),
        encounters: v.optional(v.array(FhirEncounterSchema)),
        groupCode: v.optional(v.string()),
        identifier: v.optional(v.string()),
        observations: v.optional(v.array(FhirObservationSchema)),
        patient: v.optional(FhirPatientSchema),
        practitioners: v.optional(v.array(FhirPractitionerSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
