import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CollectionResponseWithTotalPublicSequenceLiteResponseSchema,
  PublicCreateSequenceResponseSchema,
  PublicSequenceEngagementTriggersRequestSchema,
  PublicSequenceEnrollmentLiteResponseSchema,
  PublicSequenceEnrollmentRequestSchema,
  PublicSequenceEnrollmentResponseSchema,
  PublicSequencePerformanceResponseSchema,
  PublicSequenceRequestSchema,
  PublicSequenceResponseSchema,
  PublicSequenceResponseV2Schema,
  PublicSequenceSettingsRequestSchema,
  PublicSequenceStepDependencyRequestSchema,
  PublicSequenceStepRequestSchema,
} from '../components'

export const getAutomationSequences202609 = os
  .route({
    method: 'GET',
    path: '/automation/sequences/2026-09',
    tags: ['Basic'],
    summary: 'List sequences',
    description:
      'Retrieve a list of sequences for a specified user in your HubSpot account. This endpoint allows you to filter sequences by user ID and optionally paginate through results using a cursor. It is useful for managing and reviewing sequences associated with a particular user. ',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      userId: z.string().meta({ examples: [null] }),
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponseWithTotalPublicSequenceLiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationSequences202609Enrollments = os
  .route({
    method: 'POST',
    path: '/automation/sequences/2026-09/enrollments',
    tags: ['Enrollment'],
    summary: 'Enroll a contact',
    description:
      'Enroll a contact into a sequence using the specified sequence ID. This operation requires the user ID to be provided as a query parameter. The request body must include the contact ID, sender email, and sequence ID. This endpoint is useful for automating the enrollment of contacts into predefined sequences for streamlined communication and follow-up processes.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      userId: z.string().meta({ examples: [null] }),
      contactId: z
        .string()
        .meta({
          description:
            'The unique identifier of the contact to be enrolled in the sequence. It is a string.',
          examples: [null],
        }),
      senderAliasAddress: z
        .string()
        .meta({
          description:
            "An optional alias email address that can be used as the sender's address. It is a string.",
          examples: [null],
        })
        .exactOptional(),
      senderEmail: z
        .string()
        .meta({
          description:
            'The email address of the sender responsible for the sequence enrollment. It is a string.',
          examples: [null],
        }),
      sequenceId: z
        .string()
        .meta({
          description:
            'The unique identifier of the sequence in which the contact is to be enrolled. It is a string.',
          examples: [null],
        }),
    }),
  )
  .output(PublicSequenceEnrollmentLiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationSequences202609EnrollmentsContactContactId = os
  .route({
    method: 'GET',
    path: '/automation/sequences/2026-09/enrollments/contact/{contactId}',
    tags: ['Enrollment'],
    summary: 'Retrieve enrollment details',
    description:
      "Retrieve the sequence enrollment details for a specific contact in your HubSpot account. This endpoint provides information about the sequence a contact is enrolled in, including enrollment dates and the sequence's name and ID.",
    successDescription: 'successful operation',
  })
  .input(z.object({ contactId: z.string().meta({ examples: [null] }) }))
  .output(PublicSequenceEnrollmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationSequences202609ServiceaccountsEnrollments = os
  .route({
    method: 'POST',
    path: '/automation/sequences/2026-09/serviceaccounts/enrollments',
    tags: ['Enrollment'],
    summary: 'Enroll Service Account',
    description:
      'Enroll a service account into a sequence using the specified enrollment details. This endpoint is useful for automating the process of adding service accounts to sequences, which can help streamline workflows and ensure consistent engagement strategies. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.',
    successDescription: 'successful operation',
  })
  .input(PublicSequenceEnrollmentRequestSchema)
  .output(PublicSequenceEnrollmentLiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationSequences202609ServiceaccountsSequences = os
  .route({
    method: 'GET',
    path: '/automation/sequences/2026-09/serviceaccounts/sequences',
    tags: ['Basic'],
    summary: 'List sequences',
    description:
      'Retrieve a list of sequences available in the service account. This endpoint supports pagination and allows filtering by sequence name. It is useful for obtaining an overview of sequences for management or reporting purposes. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponseWithTotalPublicSequenceLiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationSequences202609ServiceaccountsSequences = os
  .route({
    method: 'POST',
    path: '/automation/sequences/2026-09/serviceaccounts/sequences',
    tags: ['Basic'],
    summary: 'Create sequence',
    description:
      "Create a new sequence in your HubSpot account using the specified settings and steps. This endpoint allows you to define the sequence's properties, such as its name, settings, steps, and dependencies, to automate processes effectively. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.",
    successDescription: 'successful operation',
  })
  .input(PublicSequenceRequestSchema)
  .output(PublicCreateSequenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationSequences202609ServiceaccountsSequencesSequenceId = os
  .route({
    method: 'GET',
    path: '/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}',
    tags: ['Basic'],
    summary: 'Retrieve sequence',
    description:
      "Retrieve details of a specific sequence in your HubSpot account using the sequence ID. This endpoint provides comprehensive information about the sequence, including its settings, steps, and dependencies. It is useful for obtaining sequence configurations and understanding the sequence's structure and components. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.",
    successDescription: 'successful operation',
  })
  .input(z.object({ sequenceId: z.string().meta({ examples: [null] }) }))
  .output(PublicSequenceResponseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAutomationSequences202609ServiceaccountsSequencesSequenceId = os
  .route({
    method: 'PUT',
    path: '/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}',
    tags: ['Basic'],
    summary: 'Update sequence',
    description:
      'Update an existing sequence in your HubSpot account using its unique identifier. This endpoint allows you to modify the sequence settings, steps, and dependencies. Ensure that the sequenceId provided in the path is valid and corresponds to the sequence you wish to update. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      sequenceId: z.string().meta({ examples: [null] }),
      dependencies: z
        .array(PublicSequenceStepDependencyRequestSchema)
        .meta({
          description:
            'An array of dependencies between sequence steps, each defined by the PublicSequenceStepDependencyRequest schema.',
          examples: [null],
        }),
      dynamic: z
        .boolean()
        .meta({
          description: 'A boolean indicating whether the sequence is dynamic.',
          examples: [null],
        }),
      engagementTriggers: PublicSequenceEngagementTriggersRequestSchema.exactOptional(),
      folderId: z
        .string()
        .meta({
          description: 'The identifier of the folder where the sequence is stored. It is a string.',
          examples: [null],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the sequence. It is a string.', examples: [null] }),
      settings: PublicSequenceSettingsRequestSchema,
      steps: z
        .array(PublicSequenceStepRequestSchema)
        .meta({
          description:
            'An array of steps in the sequence, each defined by the PublicSequenceStepRequest schema.',
          examples: [null],
        }),
    }),
  )
  .output(PublicSequenceResponseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationSequences202609ServiceaccountsSequencesSequenceId = os
  .route({
    method: 'DELETE',
    path: '/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}',
    tags: ['Basic'],
    summary: 'Delete sequence',
    description:
      'Delete a specific sequence in your HubSpot account using its unique identifier. This operation will remove the sequence and can optionally override active enrollments if specified. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      sequenceId: z.string().meta({ examples: [null] }),
      overrideActiveEnrollment: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformance = os
  .route({
    method: 'GET',
    path: '/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}/performance',
    tags: ['Basic'],
    summary: 'Retrieve performance',
    description:
      "Retrieve the performance metrics of a specific sequence in your HubSpot account. This endpoint provides detailed insights into the sequence's effectiveness, including metrics such as opened, clicked, and replied rates. It is useful for analyzing the success of your sequences over time. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      sequenceId: z.string().meta({ examples: [null] }),
      timelineInterval: z
        .string()
        .default('WEEK')
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(PublicSequencePerformanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationSequences202609SequenceId = os
  .route({
    method: 'GET',
    path: '/automation/sequences/2026-09/{sequenceId}',
    tags: ['Basic'],
    summary: 'Retrieve sequence',
    description:
      "Retrieve details of a specific sequence in your HubSpot account using its unique identifier. This endpoint requires specifying the sequence ID and the user ID associated with the sequence. It is useful for accessing detailed information about a sequence's configuration and status. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      sequenceId: z.string().meta({ examples: [null] }),
      userId: z.string().meta({ examples: [null] }),
    }),
  )
  .output(PublicSequenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
