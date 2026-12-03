import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(CodeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPatientmanagementLookuptypes = os
  .route({
    method: 'GET',
    path: '/patientmanagement/lookuptypes',
    tags: ['patient-management-controller'],
    summary: 'getPatientManagementLookupTypes',
    description: 'getPatientManagementLookupTypes',
  })
  .output(type(LookupTypeSchema).array())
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
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      identifierId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      identifierId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'condition?': FhirConditionSchema,
      'encounters?': type(FhirEncounterSchema).array(),
      'groupCode?': type('string'),
      'identifier?': type('string'),
      'observations?': type(FhirObservationSchema).array(),
      'patient?': FhirPatientSchema,
      'practitioners?': type(FhirPractitionerSchema).array(),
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
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      groupId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      identifierId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'condition?': FhirConditionSchema,
      'encounters?': type(FhirEncounterSchema).array(),
      'groupCode?': type('string'),
      'identifier?': type('string'),
      'observations?': type(FhirObservationSchema).array(),
      'patient?': FhirPatientSchema,
      'practitioners?': type(FhirPractitionerSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
