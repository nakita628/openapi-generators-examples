import { os } from '@orpc/server'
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

export const getPatientmanagementDiagnoses = os
  .route({
    method: 'GET',
    path: '/patientmanagement/diagnoses',
    tags: ['patient-management-controller'],
    summary: 'getPatientManagementDiagnoses',
    description: 'getPatientManagementDiagnoses',
  })
  .output(z.array(CodeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientmanagementLookuptypes = os
  .route({
    method: 'GET',
    path: '/patientmanagement/lookuptypes',
    tags: ['patient-management-controller'],
    summary: 'getPatientManagementLookupTypes',
    description: 'getPatientManagementLookupTypes',
  })
  .output(z.array(LookupTypeSchema))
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
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      groupId: z.coerce.bigint().pipe(z.int64()),
      identifierId: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      groupId: z.coerce.bigint().pipe(z.int64()),
      identifierId: z.coerce.bigint().pipe(z.int64()),
      condition: FhirConditionSchema.exactOptional(),
      encounters: z.array(FhirEncounterSchema).exactOptional(),
      groupCode: z.string().exactOptional(),
      identifier: z.string().exactOptional(),
      observations: z.array(FhirObservationSchema).exactOptional(),
      patient: FhirPatientSchema.exactOptional(),
      practitioners: z.array(FhirPractitionerSchema).exactOptional(),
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
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      groupId: z.coerce.bigint().pipe(z.int64()),
      identifierId: z.coerce.bigint().pipe(z.int64()),
      condition: FhirConditionSchema.exactOptional(),
      encounters: z.array(FhirEncounterSchema).exactOptional(),
      groupCode: z.string().exactOptional(),
      identifier: z.string().exactOptional(),
      observations: z.array(FhirObservationSchema).exactOptional(),
      patient: FhirPatientSchema.exactOptional(),
      practitioners: z.array(FhirPractitionerSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
