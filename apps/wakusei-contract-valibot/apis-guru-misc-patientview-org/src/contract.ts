import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ token: v.string() })),
  getAuthTokenBasicuserinformation: oc
    .route({
      method: 'GET',
      path: '/auth/{token}/basicuserinformation',
      tags: ['auth-controller'],
      summary: 'Get Basic User Information',
      description:
        'Once logged in and have a token, get basic user information including group role membership',
    })
    .input(v.object({ token: v.string() })),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(CodeSchema)),
  getPatientmanagementLookuptypes: oc
    .route({
      method: 'GET',
      path: '/patientmanagement/lookuptypes',
      tags: ['patient-management-controller'],
      summary: 'getPatientManagementLookupTypes',
      description: 'getPatientManagementLookupTypes',
    })
    .output(v.array(LookupTypeSchema)),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.array(ObservationHeadingSchema)),
  getUserUserIdObservations: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/observations',
      tags: ['observation-controller'],
      summary: 'Get Observations of Multiple Types For a User',
      description: 'Given a User ID and search parameters, retrieve a page of observations.',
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
        code: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        orderDirection: v.string(),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        code: v.string(),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        code: v.string(),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.array(ObservationHeadingSchema)),
}
