import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AssignmentSchema,
  CapacityCommitmentSchema,
  EmptySchema,
  ListAssignmentsResponseSchema,
  ListCapacityCommitmentsResponseSchema,
  ListReservationsResponseSchema,
  ReservationSchema,
  SearchAssignmentsResponseSchema,
  SplitCapacityCommitmentResponseSchema,
  StatusSchema,
} from './components'

export const contract = {
  getV1beta1Name: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Returns information about the reservation.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ReservationSchema),
  deleteV1beta1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description:
        "Deletes a assignment. No expansion will happen. Example: * Organization `organizationA` contains two projects, `project1` and `project2`. * Reservation `res1` exists and was created previously. * CreateAssignment was used previously to define the following associations between entities and reservations: `` and `` In this example, deletion of the `` assignment won't affect the other assignment ``. After said deletion, queries from `project1` will still use `res1` while queries from `project2` will switch to use on-demand mode.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1beta1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Updates an existing assignment. Only the `priority` field can be updated.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        assignee: z
          .string()
          .meta({
            description:
              'The resource which will use the reservation. E.g. `projects/myproject`, `folders/123`, or `organizations/456`.',
          })
          .exactOptional(),
        jobType: z
          .enum(['JOB_TYPE_UNSPECIFIED', 'PIPELINE', 'QUERY', 'ML_EXTERNAL'])
          .meta({ description: 'Which type of jobs will use the reservation.' })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE'])
          .meta({ description: 'Output only. State of the assignment.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(AssignmentSchema),
  postV1beta1NameMove: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:move',
      tags: ['projects'],
      description:
        'Moves an assignment under a new reservation. This differs from removing an existing assignment and recreating a new one by providing a transactional change that ensures an assignee always has an associated reservation.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        destinationId: z
          .string()
          .meta({
            description:
              'The new reservation ID, e.g.: `projects/myotherproject/locations/US/reservations/team2-prod`',
          })
          .exactOptional(),
      }),
    )
    .output(AssignmentSchema),
  postV1beta1NameSplit: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:split',
      tags: ['projects'],
      description:
        'Splits capacity commitment to two commitments of the same plan and `commitment_end_time`. A common use case is to enable downgrading commitments. For example, in order to downgrade from 10000 slots to 8000, you might split a 10000 capacity commitment into commitments of 2000 and 8000. Then, you delete the first one after the commitment end time passes.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        slotCount: z
          .string()
          .meta({ description: 'Number of slots in the capacity commitment after the split.' })
          .exactOptional(),
      }),
    )
    .output(SplitCapacityCommitmentResponseSchema),
  getV1beta1ParentAssignments: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/assignments',
      tags: ['projects'],
      description:
        'Lists assignments. Only explicitly created assignments will be returned. Example: * Organization `organizationA` contains two projects, `project1` and `project2`. * Reservation `res1` exists and was created previously. * CreateAssignment was used previously to define the following associations between entities and reservations: `` and `` In this example, ListAssignments will just return the above two assignments for reservation `res1`, and no expansion/merge will happen. The wildcard "-" can be used for reservations in the request. In that case all assignments belongs to the specified project and location will be listed. **Note** "-" cannot be used for projects nor locations.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAssignmentsResponseSchema),
  postV1beta1ParentAssignments: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/assignments',
      tags: ['projects'],
      description:
        'Creates an assignment object which allows the given project to submit jobs of a certain type using slots from the specified reservation. Currently a resource (project, folder, organization) can only have one assignment per each (job_type, location) combination, and that reservation will be used for all jobs of the matching type. Different assignments can be created on different levels of the projects, folders or organization hierarchy. During query execution, the assignment is looked up at the project, folder and organization levels in that order. The first assignment found is applied to the query. When creating assignments, it does not matter if other assignments exist at higher levels. Example: * The organization `organizationA` contains two projects, `project1` and `project2`. * Assignments for all three entities (`organizationA`, `project1`, and `project2`) could all be created and mapped to the same or different reservations. "None" assignments represent an absence of the assignment. Projects assigned to None use on-demand pricing. To create a "None" assignment, use "none" as a reservation_id in the parent. Example parent: `projects/myproject/locations/US/reservations/none`. Returns `google.rpc.Code.PERMISSION_DENIED` if user does not have \'bigquery.admin\' permissions on the project using the reservation and the project that owns this reservation. Returns `google.rpc.Code.INVALID_ARGUMENT` when location of the assignment does not match location of the reservation.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        assignmentId: z.string().exactOptional(),
        assignee: z
          .string()
          .meta({
            description:
              'The resource which will use the reservation. E.g. `projects/myproject`, `folders/123`, or `organizations/456`.',
          })
          .exactOptional(),
        jobType: z
          .enum(['JOB_TYPE_UNSPECIFIED', 'PIPELINE', 'QUERY', 'ML_EXTERNAL'])
          .meta({ description: 'Which type of jobs will use the reservation.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. Name of the resource. E.g.: `projects/myproject/locations/US/reservations/team1-prod/assignments/123`. The assignment_id must only contain lower case alphanumeric characters or dashes and the max length is 64 characters.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE'])
          .meta({ description: 'Output only. State of the assignment.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(AssignmentSchema),
  getV1beta1ParentCapacityCommitments: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/capacityCommitments',
      tags: ['projects'],
      description: 'Lists all the capacity commitments for the admin project.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCapacityCommitmentsResponseSchema),
  postV1beta1ParentCapacityCommitments: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/capacityCommitments',
      tags: ['projects'],
      description: 'Creates a new capacity commitment resource.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        capacityCommitmentId: z.string().exactOptional(),
        enforceSingleAdminProjectPerOrg: z.stringbool().exactOptional(),
        commitmentEndTime: z
          .string()
          .meta({
            description:
              'Output only. The end of the current commitment period. It is applicable only for ACTIVE capacity commitments.',
            readOnly: true,
          })
          .exactOptional(),
        commitmentStartTime: z
          .string()
          .meta({
            description:
              'Output only. The start of the current commitment period. It is applicable only for ACTIVE capacity commitments.',
            readOnly: true,
          })
          .exactOptional(),
        failureStatus: StatusSchema.exactOptional(),
        multiRegionAuxiliary: z
          .boolean()
          .meta({
            description:
              "Applicable only for commitments located within one of the BigQuery multi-regions (US or EU). If set to true, this commitment is placed in the organization's secondary region which is designated for disaster recovery purposes. If false, this commitment is placed in the organization's default region.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the capacity commitment, e.g., `projects/myproject/locations/US/capacityCommitments/123` The commitment_id must only contain lower case alphanumeric characters or dashes. It must start with a letter and must not end with a dash. Its maximum length is 64 characters.',
            readOnly: true,
          })
          .exactOptional(),
        plan: z
          .enum(['COMMITMENT_PLAN_UNSPECIFIED', 'FLEX', 'TRIAL', 'MONTHLY', 'ANNUAL'])
          .meta({ description: 'Capacity commitment commitment plan.' })
          .exactOptional(),
        renewalPlan: z
          .enum(['COMMITMENT_PLAN_UNSPECIFIED', 'FLEX', 'TRIAL', 'MONTHLY', 'ANNUAL'])
          .meta({
            description:
              'The plan this capacity commitment is converted to after commitment_end_time passes. Once the plan is changed, committed period is extended according to commitment plan. Only applicable for ANNUAL commitments.',
          })
          .exactOptional(),
        slotCount: z
          .string()
          .meta({ description: 'Number of slots in this commitment.' })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE', 'FAILED'])
          .meta({ description: 'Output only. State of the commitment.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(CapacityCommitmentSchema),
  postV1beta1ParentCapacityCommitmentsMerge: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/capacityCommitments:merge',
      tags: ['projects'],
      description:
        'Merges capacity commitments of the same plan into a single commitment. The resulting capacity commitment has the greater commitment_end_time out of the to-be-merged capacity commitments. Attempting to merge capacity commitments of different plan will fail with the error code `google.rpc.Code.FAILED_PRECONDITION`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        capacityCommitmentIds: z
          .array(z.string())
          .meta({
            description:
              "Ids of capacity commitments to merge. These capacity commitments must exist under admin project and location specified in the parent. ID is the last portion of capacity commitment name e.g., 'abc' for projects/myproject/locations/US/capacityCommitments/abc",
          })
          .exactOptional(),
      }),
    )
    .output(CapacityCommitmentSchema),
  getV1beta1ParentReservations: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/reservations',
      tags: ['projects'],
      description: 'Lists all the reservations for the project in the specified location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListReservationsResponseSchema),
  postV1beta1ParentReservations: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/reservations',
      tags: ['projects'],
      description: 'Creates a new reservation resource.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        reservationId: z.string().exactOptional(),
        concurrency: z
          .string()
          .meta({
            description:
              'Job concurrency target which sets a soft upper bound on the number of jobs that can run concurrently in this reservation. This is a soft target due to asynchronous nature of the system and various optimizations for small queries. Default value is 0 which means that concurrency target will be automatically computed by the system. NOTE: this field is exposed as `target_job_concurrency` in the Information Schema, DDL and BQ CLI.',
          })
          .exactOptional(),
        creationTime: z
          .string()
          .meta({ description: 'Output only. Creation time of the reservation.', readOnly: true })
          .exactOptional(),
        ignoreIdleSlots: z
          .boolean()
          .meta({
            description:
              'If false, any query or pipeline job using this reservation will use idle slots from other reservations within the same admin project. If true, a query or pipeline job using this reservation will execute with the slot capacity specified in the slot_capacity field at most.',
          })
          .exactOptional(),
        multiRegionAuxiliary: z
          .boolean()
          .meta({
            description:
              "Applicable only for reservations located within one of the BigQuery multi-regions (US or EU). If set to true, this reservation is placed in the organization's secondary region which is designated for disaster recovery purposes. If false, this reservation is placed in the organization's default region.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the reservation, e.g., `projects/*/locations/*/reservations/team1-prod`. The reservation_id must only contain lower case alphanumeric characters or dashes. It must start with a letter and must not end with a dash. Its maximum length is 64 characters.',
          })
          .exactOptional(),
        slotCapacity: z
          .string()
          .meta({
            description:
              "Minimum slots available to this reservation. A slot is a unit of computational power in BigQuery, and serves as the unit of parallelism. Queries using this reservation might use more slots during runtime if ignore_idle_slots is set to false. If the new reservation's slot capacity exceeds the project's slot capacity or if total slot capacity of the new reservation and its siblings exceeds the project's slot capacity, the request will fail with `google.rpc.Code.RESOURCE_EXHAUSTED`. NOTE: for reservations in US or EU multi-regions, slot capacity constraints are checked separately for default and auxiliary regions. See multi_region_auxiliary flag for more details.",
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Last update time of the reservation.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ReservationSchema),
  getV1beta1ParentSearchAssignments: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}:searchAssignments',
      tags: ['projects'],
      description:
        'Looks up assignments for a specified resource for a particular region. If the request is about a project: 1. Assignments created on the project will be returned if they exist. 2. Otherwise assignments created on the closest ancestor will be returned. 3. Assignments for different JobTypes will all be returned. The same logic applies if the request is about a folder. If the request is about an organization, then assignments created on the organization will be returned (organization doesn\'t have ancestors). Comparing to ListAssignments, there are some behavior differences: 1. permission on the assignee will be verified in this API. 2. Hierarchy lookup (project->folder->organization) happens in this API. 3. Parent here is `projects/*/locations/*`, instead of `projects/*/locations/*reservations/*`. **Note** "-" cannot be used for projects nor locations.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(SearchAssignmentsResponseSchema),
}
