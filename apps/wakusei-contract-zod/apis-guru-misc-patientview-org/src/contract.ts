import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ token: z.string() })),
  getAuthTokenBasicuserinformation: oc
    .route({
      method: 'GET',
      path: '/auth/{token}/basicuserinformation',
      tags: ['auth-controller'],
      summary: 'Get Basic User Information',
      description:
        'Once logged in and have a token, get basic user information including group role membership',
    })
    .input(z.object({ token: z.string() })),
  getPatientUserIdBasic: oc
    .route({
      method: 'GET',
      path: '/patient/{userId}/basic',
      tags: ['patient-controller'],
      summary: 'Get Basic Patient Information',
      description:
        'Given a User ID, get basic patient information for a user from clinical data stored in FHIR',
    })
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
  getPatientmanagementDiagnoses: oc
    .route({
      method: 'GET',
      path: '/patientmanagement/diagnoses',
      tags: ['patient-management-controller'],
      summary: 'getPatientManagementDiagnoses',
      description: 'getPatientManagementDiagnoses',
    })
    .output(z.array(CodeSchema)),
  getPatientmanagementLookuptypes: oc
    .route({
      method: 'GET',
      path: '/patientmanagement/lookuptypes',
      tags: ['patient-management-controller'],
      summary: 'getPatientManagementLookupTypes',
      description: 'getPatientManagementLookupTypes',
    })
    .output(z.array(LookupTypeSchema)),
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
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        groupId: z.coerce.bigint().pipe(z.int64()),
        identifierId: z.coerce.bigint().pipe(z.int64()),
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
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(z.array(ObservationHeadingSchema)),
  getUserUserIdObservations: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/observations',
      tags: ['observation-controller'],
      summary: 'Get Observations of Multiple Types For a User',
      description: 'Given a User ID and search parameters, retrieve a page of observations.',
    })
    .input(
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        code: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        limit: z.coerce.bigint().pipe(z.int64()),
        offset: z.coerce.bigint().pipe(z.int64()),
        orderDirection: z.string(),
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
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()), code: z.string() })),
  getUserUserIdObservationsCodePatiententered: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/observations/{code}/patiententered',
      tags: ['observation-controller'],
      summary: 'Get patient entered Observations of a Certain Type For a User',
      description: 'Given a User ID and observation code, retrieve patient entered observations.',
    })
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()), code: z.string() })),
  getUserUserIdPatiententeredobservationheadings: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/patiententeredobservationheadings',
      tags: ['observation-heading-controller'],
      summary: 'Get Available Patient Entered Observations Types For a User',
      description:
        'Given a User ID retrieve a list of available observation types for that user (where they have patient entered observation data).',
    })
    .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
    .output(z.array(ObservationHeadingSchema)),
}
