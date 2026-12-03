import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CodeSchema,
  CredentialsSchema,
  FhirConditionSchema,
  FhirEncounterSchema,
  FhirObservationSchema,
  FhirPatientSchema,
  FhirPractitionerSchema,
  LookupTypeSchema,
  ObservationHeadingSchema,
  PatientManagementSchema,
} from './components'

export const contract = {
  postAuthLogin: oc
    .route({
      method: 'POST',
      path: '/auth/login',
      tags: ['auth-controller'],
      summary: 'Log In',
      description:
        'Authenticate using username and password, returns token, which must be added to X-Auth-Token in header of all future requests',
      successDescription: 'Description was not specified',
    })
    .input(CredentialsSchema),
  deleteAuthLogoutToken: oc
    .route({
      method: 'DELETE',
      path: '/auth/logout/{token}',
      tags: ['auth-controller'],
      summary: 'Log Out',
      description: 'Log Out',
      successDescription: 'Description was not specified',
    })
    .input(type({ token: type('string') })),
  getAuthTokenBasicuserinformation: oc
    .route({
      method: 'GET',
      path: '/auth/{token}/basicuserinformation',
      tags: ['auth-controller'],
      summary: 'Get Basic User Information',
      description:
        'Once logged in and have a token, get basic user information including group role membership',
    })
    .input(type({ token: type('string') })),
  getPatientUserIdBasic: oc
    .route({
      method: 'GET',
      path: '/patient/{userId}/basic',
      tags: ['patient-controller'],
      summary: 'Get Basic Patient Information',
      description:
        'Given a User ID, get basic patient information for a user from clinical data stored in FHIR',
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
      }),
    ),
  getPatientmanagementDiagnoses: oc
    .route({
      method: 'GET',
      path: '/patientmanagement/diagnoses',
      tags: ['patient-management-controller'],
      summary: 'getPatientManagementDiagnoses',
      description: 'getPatientManagementDiagnoses',
    })
    .output(type(CodeSchema).array()),
  getPatientmanagementLookuptypes: oc
    .route({
      method: 'GET',
      path: '/patientmanagement/lookuptypes',
      tags: ['patient-management-controller'],
      summary: 'getPatientManagementLookupTypes',
      description: 'getPatientManagementLookupTypes',
    })
    .output(type(LookupTypeSchema).array()),
  postPatientmanagementValidate: oc
    .route({
      method: 'POST',
      path: '/patientmanagement/validate',
      tags: ['patient-management-controller'],
      summary: 'validatePatientManagement',
      description: 'validatePatientManagement',
      successDescription: 'Description was not specified',
    })
    .input(PatientManagementSchema),
  getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId: oc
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
    .output(PatientManagementSchema),
  postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId: oc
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
    ),
  postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeries: oc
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
    ),
  getUserUserIdAvailableobservationheadings: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/availableobservationheadings',
      tags: ['observation-heading-controller'],
      summary: 'Get Available Observations Types For a User',
      description:
        'Given a User ID retrieve a list of available observation types for that user (where they have observation data).',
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
      }),
    )
    .output(type(ObservationHeadingSchema).array()),
  getUserUserIdObservations: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/observations',
      tags: ['observation-controller'],
      summary: 'Get Observations of Multiple Types For a User',
      description: 'Given a User ID and search parameters, retrieve a page of observations.',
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
        code: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        limit: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        offset: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        orderDirection: type('string'),
      }),
    ),
  getUserUserIdObservationsCode: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/observations/{code}',
      tags: ['observation-controller'],
      summary: 'Get Observations of a Certain Type For a User',
      description: 'Given a User ID and observation code, retrieve all observations.',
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
        code: type('string'),
      }),
    ),
  getUserUserIdObservationsCodePatiententered: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/observations/{code}/patiententered',
      tags: ['observation-controller'],
      summary: 'Get patient entered Observations of a Certain Type For a User',
      description: 'Given a User ID and observation code, retrieve patient entered observations.',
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
        code: type('string'),
      }),
    ),
  getUserUserIdPatiententeredobservationheadings: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/patiententeredobservationheadings',
      tags: ['observation-heading-controller'],
      summary: 'Get Available Patient Entered Observations Types For a User',
      description:
        'Given a User ID retrieve a list of available observation types for that user (where they have patient entered observation data).',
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
      }),
    )
    .output(type(ObservationHeadingSchema).array()),
}
