import { os } from '@orpc/server'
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

export const getPatientmanagementDiagnoses = os
  .route({
    method: 'GET',
    path: '/patientmanagement/diagnoses',
    tags: ['patient-management-controller'],
    summary: 'getPatientManagementDiagnoses',
    description: 'getPatientManagementDiagnoses',
  })
  .output(v.array(CodeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientmanagementLookuptypes = os
  .route({
    method: 'GET',
    path: '/patientmanagement/lookuptypes',
    tags: ['patient-management-controller'],
    summary: 'getPatientManagementLookupTypes',
    description: 'getPatientManagementLookupTypes',
  })
  .output(v.array(LookupTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPatientmanagementValidate = os
  .route({
    method: 'POST',
    path: '/patientmanagement/validate',
    tags: ['patient-management-controller'],
    summary: 'validatePatientManagement',
    description: 'validatePatientManagement',
    successDescription: 'Description was not specified',
  })
  .input(PatientManagementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId = os
  .route({
    method: 'GET',
    path: '/patientmanagement/{userId}/group/{groupId}/identifier/{identifierId}',
    tags: ['patient-management-controller'],
    summary: 'getPatientManagement',
    description: 'getPatientManagement',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      identifierId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(PatientManagementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId = os
  .route({
    method: 'POST',
    path: '/patientmanagement/{userId}/group/{groupId}/identifier/{identifierId}',
    tags: ['patient-management-controller'],
    summary: 'savePatientManagement',
    description: 'savePatientManagement',
    successDescription: 'Description was not specified',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      identifierId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeries = os
  .route({
    method: 'POST',
    path: '/patientmanagement/{userId}/group/{groupId}/identifier/{identifierId}/surgeries',
    tags: ['patient-management-controller'],
    summary: 'savePatientManagementSurgeries',
    description: 'savePatientManagementSurgeries',
    successDescription: 'Description was not specified',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      identifierId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
