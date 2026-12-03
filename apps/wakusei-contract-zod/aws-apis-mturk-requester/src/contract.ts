import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AcceptQualificationRequestRequestSchema,
  AcceptQualificationRequestResponseSchema,
  ApproveAssignmentRequestSchema,
  ApproveAssignmentResponseSchema,
  AssignmentStatusListSchema,
  AssociateQualificationWithWorkerRequestSchema,
  AssociateQualificationWithWorkerResponseSchema,
  BooleanSchema,
  CreateAdditionalAssignmentsForHITRequestSchema,
  CreateAdditionalAssignmentsForHITResponseSchema,
  CreateHITRequestSchema,
  CreateHITResponseSchema,
  CreateHITTypeRequestSchema,
  CreateHITTypeResponseSchema,
  CreateHITWithHITTypeRequestSchema,
  CreateHITWithHITTypeResponseSchema,
  CreateQualificationTypeRequestSchema,
  CreateQualificationTypeResponseSchema,
  CreateWorkerBlockRequestSchema,
  CreateWorkerBlockResponseSchema,
  DeleteHITRequestSchema,
  DeleteHITResponseSchema,
  DeleteQualificationTypeRequestSchema,
  DeleteQualificationTypeResponseSchema,
  DeleteWorkerBlockRequestSchema,
  DeleteWorkerBlockResponseSchema,
  DisassociateQualificationFromWorkerRequestSchema,
  DisassociateQualificationFromWorkerResponseSchema,
  EntityIdSchema,
  GetAccountBalanceRequestSchema,
  GetAccountBalanceResponseSchema,
  GetAssignmentRequestSchema,
  GetAssignmentResponseSchema,
  GetFileUploadURLRequestSchema,
  GetFileUploadURLResponseSchema,
  GetHITRequestSchema,
  GetHITResponseSchema,
  GetQualificationScoreRequestSchema,
  GetQualificationScoreResponseSchema,
  GetQualificationTypeRequestSchema,
  GetQualificationTypeResponseSchema,
  ListAssignmentsForHITResponseSchema,
  ListBonusPaymentsResponseSchema,
  ListHITsForQualificationTypeResponseSchema,
  ListHITsResponseSchema,
  ListQualificationRequestsResponseSchema,
  ListQualificationTypesResponseSchema,
  ListReviewPolicyResultsForHITResponseSchema,
  ListReviewableHITsResponseSchema,
  ListWorkerBlocksResponseSchema,
  ListWorkersWithQualificationTypeResponseSchema,
  NotifyWorkersRequestSchema,
  NotifyWorkersResponseSchema,
  QualificationStatusSchema,
  RejectAssignmentRequestSchema,
  RejectAssignmentResponseSchema,
  RejectQualificationRequestRequestSchema,
  RejectQualificationRequestResponseSchema,
  ReviewPolicyLevelListSchema,
  ReviewableHITStatusSchema,
  SendBonusRequestSchema,
  SendBonusResponseSchema,
  SendTestEventNotificationRequestSchema,
  SendTestEventNotificationResponseSchema,
  StringSchema,
  UpdateExpirationForHITRequestSchema,
  UpdateExpirationForHITResponseSchema,
  UpdateHITReviewStatusRequestSchema,
  UpdateHITReviewStatusResponseSchema,
  UpdateHITTypeOfHITRequestSchema,
  UpdateHITTypeOfHITResponseSchema,
  UpdateNotificationSettingsRequestSchema,
  UpdateNotificationSettingsResponseSchema,
  UpdateQualificationTypeRequestSchema,
  UpdateQualificationTypeResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequest: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest',
      description:
        "<p> The <code>AcceptQualificationRequest</code> operation approves a Worker's request for a Qualification. </p> <p> Only the owner of the Qualification type can grant a Qualification request for that type. </p> <p> A successful request for the <code>AcceptQualificationRequest</code> operation returns with no errors and an empty body. </p>",
      successDescription: 'Success',
    })
    .input(AcceptQualificationRequestRequestSchema)
    .output(AcceptQualificationRequestResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117ApproveAssignment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment',
      description:
        "<p> The <code>ApproveAssignment</code> operation approves the results of a completed assignment. </p> <p> Approving an assignment initiates two payments from the Requester's Amazon.com account </p> <ul> <li> <p> The Worker who submitted the results is paid the reward specified in the HIT. </p> </li> <li> <p> Amazon Mechanical Turk fees are debited. </p> </li> </ul> <p> If the Requester's account does not have adequate funds for these payments, the call to ApproveAssignment returns an exception, and the approval is not processed. You can include an optional feedback message with the approval, which the Worker can see in the Status section of the web site. </p> <p> You can also call this operation for assignments that were previous rejected and approve them by explicitly overriding the previous rejection. This only works on rejected assignments that were submitted within the previous 30 days and only if the assignment's related HIT has not been deleted. </p>",
      successDescription: 'Success',
    })
    .input(ApproveAssignmentRequestSchema)
    .output(ApproveAssignmentResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorker: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker',
      description:
        '<p> The <code>AssociateQualificationWithWorker</code> operation gives a Worker a Qualification. <code>AssociateQualificationWithWorker</code> does not require that the Worker submit a Qualification request. It gives the Qualification directly to the Worker. </p> <p> You can only assign a Qualification of a Qualification type that you created (using the <code>CreateQualificationType</code> operation). </p> <note> <p> Note: <code>AssociateQualificationWithWorker</code> does not affect any pending Qualification requests for the Qualification by the Worker. If you assign a Qualification to a Worker, then later grant a Qualification request made by the Worker, the granting of the request may modify the Qualification score. To resolve a pending Qualification request without affecting the Qualification the Worker already has, reject the request with the <code>RejectQualificationRequest</code> operation. </p> </note>',
      successDescription: 'Success',
    })
    .input(AssociateQualificationWithWorkerRequestSchema)
    .output(AssociateQualificationWithWorkerResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHIT: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT',
      description:
        '<p> The <code>CreateAdditionalAssignmentsForHIT</code> operation increases the maximum number of assignments of an existing HIT. </p> <p> To extend the maximum number of assignments, specify the number of additional assignments.</p> <note> <ul> <li> <p>HITs created with fewer than 10 assignments cannot be extended to have 10 or more assignments. Attempting to add assignments in a way that brings the total number of assignments for a HIT from fewer than 10 assignments to 10 or more assignments will result in an <code>AWS.MechanicalTurk.InvalidMaximumAssignmentsIncrease</code> exception.</p> </li> <li> <p>HITs that were created before July 22, 2015 cannot be extended. Attempting to extend HITs that were created before July 22, 2015 will result in an <code>AWS.MechanicalTurk.HITTooOldForExtension</code> exception. </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(CreateAdditionalAssignmentsForHITRequestSchema)
    .output(CreateAdditionalAssignmentsForHITResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117CreateHIT: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT',
      description:
        '<p>The <code>CreateHIT</code> operation creates a new Human Intelligence Task (HIT). The new HIT is made available for Workers to find and accept on the Amazon Mechanical Turk website. </p> <p> This operation allows you to specify a new HIT by passing in values for the properties of the HIT, such as its title, reward amount and number of assignments. When you pass these values to <code>CreateHIT</code>, a new HIT is created for you, with a new <code>HITTypeID</code>. The HITTypeID can be used to create additional HITs in the future without needing to specify common parameters such as the title, description and reward amount each time.</p> <p> An alternative way to create HITs is to first generate a HITTypeID using the <code>CreateHITType</code> operation and then call the <code>CreateHITWithHITType</code> operation. This is the recommended best practice for Requesters who are creating large numbers of HITs. </p> <p>CreateHIT also supports several ways to provide question data: by providing a value for the <code>Question</code> parameter that fully specifies the contents of the HIT, or by providing a <code>HitLayoutId</code> and associated <code>HitLayoutParameters</code>. </p> <note> <p> If a HIT is created with 10 or more maximum assignments, there is an additional fee. For more information, see <a href="https://requester.mturk.com/pricing">Amazon Mechanical Turk Pricing</a>.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateHITRequestSchema)
    .output(CreateHITResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117CreateHITType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType',
      description:
        ' The <code>CreateHITType</code> operation creates a new HIT type. This operation allows you to define a standard set of HIT properties to use when creating HITs. If you register a HIT type with values that match an existing HIT type, the HIT type ID of the existing type will be returned. ',
      successDescription: 'Success',
    })
    .input(CreateHITTypeRequestSchema)
    .output(CreateHITTypeResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType',
      description:
        '<p> The <code>CreateHITWithHITType</code> operation creates a new Human Intelligence Task (HIT) using an existing HITTypeID generated by the <code>CreateHITType</code> operation. </p> <p> This is an alternative way to create HITs from the <code>CreateHIT</code> operation. This is the recommended best practice for Requesters who are creating large numbers of HITs. </p> <p>CreateHITWithHITType also supports several ways to provide question data: by providing a value for the <code>Question</code> parameter that fully specifies the contents of the HIT, or by providing a <code>HitLayoutId</code> and associated <code>HitLayoutParameters</code>. </p> <note> <p> If a HIT is created with 10 or more maximum assignments, there is an additional fee. For more information, see <a href="https://requester.mturk.com/pricing">Amazon Mechanical Turk Pricing</a>. </p> </note>',
      successDescription: 'Success',
    })
    .input(CreateHITWithHITTypeRequestSchema)
    .output(CreateHITWithHITTypeResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117CreateQualificationType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType',
      description:
        ' The <code>CreateQualificationType</code> operation creates a new Qualification type, which is represented by a <code>QualificationType</code> data structure. ',
      successDescription: 'Success',
    })
    .input(CreateQualificationTypeRequestSchema)
    .output(CreateQualificationTypeResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlock: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock',
      description:
        'The <code>CreateWorkerBlock</code> operation allows you to prevent a Worker from working on your HITs. For example, you can block a Worker who is producing poor quality work. You can block up to 100,000 Workers.',
      successDescription: 'Success',
    })
    .input(CreateWorkerBlockRequestSchema)
    .output(CreateWorkerBlockResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117DeleteHIT: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT',
      description:
        "<p> The <code>DeleteHIT</code> operation is used to delete HIT that is no longer needed. Only the Requester who created the HIT can delete it. </p> <p> You can only dispose of HITs that are in the <code>Reviewable</code> state, with all of their submitted assignments already either approved or rejected. If you call the DeleteHIT operation on a HIT that is not in the <code>Reviewable</code> state (for example, that has not expired, or still has active assignments), or on a HIT that is Reviewable but without all of its submitted assignments already approved or rejected, the service will return an error. </p> <note> <ul> <li> <p> HITs are automatically disposed of after 120 days. </p> </li> <li> <p> After you dispose of a HIT, you can no longer approve the HIT's rejected assignments. </p> </li> <li> <p> Disposed HITs are not returned in results for the ListHITs operation. </p> </li> <li> <p> Disposing HITs can improve the performance of operations such as ListReviewableHITs and ListHITs. </p> </li> </ul> </note>",
      successDescription: 'Success',
    })
    .input(DeleteHITRequestSchema)
    .output(DeleteHITResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType',
      description:
        '<p> The <code>DeleteQualificationType</code> deletes a Qualification type and deletes any HIT types that are associated with the Qualification type. </p> <p>This operation does not revoke Qualifications already assigned to Workers because the Qualifications might be needed for active HITs. If there are any pending requests for the Qualification type, Amazon Mechanical Turk rejects those requests. After you delete a Qualification type, you can no longer use it to create HITs or HIT types.</p> <note> <p>DeleteQualificationType must wait for all the HITs that use the deleted Qualification type to be deleted before completing. It may take up to 48 hours before DeleteQualificationType completes and the unique name of the Qualification type is available for reuse with CreateQualificationType.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteQualificationTypeRequestSchema)
    .output(DeleteQualificationTypeResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlock: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock',
      description:
        'The <code>DeleteWorkerBlock</code> operation allows you to reinstate a blocked Worker to work on your HITs. This operation reverses the effects of the CreateWorkerBlock operation. You need the Worker ID to use this operation. If the Worker ID is missing or invalid, this operation fails and returns the message “WorkerId is invalid.” If the specified Worker is not blocked, this operation returns successfully.',
      successDescription: 'Success',
    })
    .input(DeleteWorkerBlockRequestSchema)
    .output(DeleteWorkerBlockResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorker: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
      description:
        '<p> The <code>DisassociateQualificationFromWorker</code> revokes a previously granted Qualification from a user. </p> <p> You can provide a text message explaining why the Qualification was revoked. The user who had the Qualification can see this message. </p>',
      successDescription: 'Success',
    })
    .input(DisassociateQualificationFromWorkerRequestSchema)
    .output(DisassociateQualificationFromWorkerResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117GetAccountBalance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance',
      description:
        'The <code>GetAccountBalance</code> operation retrieves the Prepaid HITs balance in your Amazon Mechanical Turk account if you are a Prepaid Requester. Alternatively, this operation will retrieve the remaining available AWS Billing usage if you have enabled AWS Billing. Note: If you have enabled AWS Billing and still have a remaining Prepaid HITs balance, this balance can be viewed on the My Account page in the Requester console.',
      successDescription: 'Success',
    })
    .input(GetAccountBalanceRequestSchema)
    .output(GetAccountBalanceResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117GetAssignment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment',
      description:
        ' The <code>GetAssignment</code> operation retrieves the details of the specified Assignment. ',
      successDescription: 'Success',
    })
    .input(GetAssignmentRequestSchema)
    .output(GetAssignmentResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURL: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL',
      description:
        ' The <code>GetFileUploadURL</code> operation generates and returns a temporary URL. You use the temporary URL to retrieve a file uploaded by a Worker as an answer to a FileUploadAnswer question for a HIT. The temporary URL is generated the instant the GetFileUploadURL operation is called, and is valid for 60 seconds. You can get a temporary file upload URL any time until the HIT is disposed. After the HIT is disposed, any uploaded files are deleted, and cannot be retrieved. Pending Deprecation on December 12, 2017. The Answer Specification structure will no longer support the <code>FileUploadAnswer</code> element to be used for the QuestionForm data structure. Instead, we recommend that Requesters who want to create HITs asking Workers to upload files to use Amazon S3. ',
      successDescription: 'Success',
    })
    .input(GetFileUploadURLRequestSchema)
    .output(GetFileUploadURLResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117GetHIT: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT',
      description:
        ' The <code>GetHIT</code> operation retrieves the details of the specified HIT. ',
      successDescription: 'Success',
    })
    .input(GetHITRequestSchema)
    .output(GetHITResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117GetQualificationScore: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore',
      description:
        "<p> The <code>GetQualificationScore</code> operation returns the value of a Worker's Qualification for a given Qualification type. </p> <p> To get a Worker's Qualification, you must know the Worker's ID. The Worker's ID is included in the assignment data returned by the <code>ListAssignmentsForHIT</code> operation. </p> <p>Only the owner of a Qualification type can query the value of a Worker's Qualification of that type.</p>",
      successDescription: 'Success',
    })
    .input(GetQualificationScoreRequestSchema)
    .output(GetQualificationScoreResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117GetQualificationType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType',
      description:
        ' The <code>GetQualificationType</code>operation retrieves information about a Qualification type using its ID. ',
      successDescription: 'Success',
    })
    .input(GetQualificationTypeRequestSchema)
    .output(GetQualificationTypeResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHIT: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT',
      description:
        '<p> The <code>ListAssignmentsForHIT</code> operation retrieves completed assignments for a HIT. You can use this operation to retrieve the results for a HIT. </p> <p> You can get assignments for a HIT at any time, even if the HIT is not yet Reviewable. If a HIT requested multiple assignments, and has received some results but has not yet become Reviewable, you can still retrieve the partial results with this operation. </p> <p> Use the AssignmentStatus parameter to control which set of assignments for a HIT are returned. The ListAssignmentsForHIT operation can return submitted assignments awaiting approval, or it can return assignments that have already been approved or rejected. You can set AssignmentStatus=Approved,Rejected to get assignments that have already been approved and rejected together in one result set. </p> <p> Only the Requester who created the HIT can retrieve the assignments for that HIT. </p> <p> Results are sorted and divided into numbered pages and the operation returns a single page of results. You can use the parameters of the operation to control sorting and pagination. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        HITId: z.intersection(EntityIdSchema, z.any().meta({ description: 'The ID of the HIT.' })),
        AssignmentStatuses: z
          .intersection(
            AssignmentStatusListSchema,
            z
              .any()
              .meta({
                description:
                  'The status of the assignments to return: Submitted | Approved | Rejected',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAssignmentsForHITResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117ListBonusPayments: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments',
      description:
        ' The <code>ListBonusPayments</code> operation retrieves the amounts of bonuses you have paid to Workers for a given HIT or assignment. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        HITId: z
          .intersection(
            EntityIdSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the HIT associated with the bonus payments to retrieve. If not specified, all bonus payments for all assignments for the given HIT are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
              }),
          )
          .exactOptional(),
        AssignmentId: z
          .intersection(
            EntityIdSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the assignment associated with the bonus payments to retrieve. If specified, only bonus payments for the given assignment are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListBonusPaymentsResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117ListHITs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs',
      description:
        " The <code>ListHITs</code> operation returns all of a Requester's HITs. The operation returns HITs of any status, except for HITs that have been deleted of with the DeleteHIT operation or that have been auto-deleted. ",
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListHITsResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType',
      description:
        ' The <code>ListHITsForQualificationType</code> operation returns the HITs that use the given Qualification type for a Qualification requirement. The operation returns HITs of any status, except for HITs that have been deleted with the <code>DeleteHIT</code> operation or that have been auto-deleted. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        QualificationTypeId: z.intersection(
          EntityIdSchema,
          z
            .any()
            .meta({ description: ' The ID of the Qualification type to use when querying HITs. ' }),
        ),
      }),
    )
    .output(ListHITsForQualificationTypeResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequests: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests',
      description:
        ' The <code>ListQualificationRequests</code> operation retrieves requests for Qualifications of a particular Qualification type. The owner of the Qualification type calls this operation to poll for pending requests, and accepts them using the AcceptQualification operation. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        QualificationTypeId: z
          .intersection(
            EntityIdSchema,
            z.any().meta({ description: 'The ID of the QualificationType.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListQualificationRequestsResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes',
      description:
        ' The <code>ListQualificationTypes</code> operation returns a list of Qualification types, filtered by an optional search term. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Query: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  ' A text query against all of the searchable attributes of Qualification types. ',
              }),
          )
          .exactOptional(),
        MustBeRequestable: z.intersection(
          BooleanSchema,
          z
            .any()
            .meta({
              description:
                'Specifies that only Qualification types that a user can request through the Amazon Mechanical Turk web site, such as by taking a Qualification test, are returned as results of the search. Some Qualification types, such as those assigned automatically by the system, cannot be requested directly by users. If false, all Qualification types, including those managed by the system, are considered. Valid values are True | False. ',
            }),
        ),
        MustBeOwnedByCaller: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  ' Specifies that only Qualification types that the Requester created are returned. If false, the operation returns all Qualification types. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListQualificationTypesResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHIT: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT',
      description:
        ' The <code>ListReviewPolicyResultsForHIT</code> operation retrieves the computed results and the actions taken in the course of executing your Review Policies for a given HIT. For information about how to specify Review Policies when you call CreateHIT, see Review Policies. The ListReviewPolicyResultsForHIT operation can return results for both Assignment-level and HIT-level review results. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        HITId: z.intersection(
          EntityIdSchema,
          z
            .any()
            .meta({
              description: 'The unique identifier of the HIT to retrieve review results for.',
            }),
        ),
        PolicyLevels: z
          .intersection(
            ReviewPolicyLevelListSchema,
            z
              .any()
              .meta({
                description:
                  ' The Policy Level(s) to retrieve review results for - HIT or Assignment. If omitted, the default behavior is to retrieve all data for both policy levels. For a list of all the described policies, see Review Policies. ',
              }),
          )
          .exactOptional(),
        RetrieveActions: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  ' Specify if the operation should retrieve a list of the actions taken executing the Review Policies and their outcomes. ',
              }),
          )
          .exactOptional(),
        RetrieveResults: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  ' Specify if the operation should retrieve a list of the results computed by the Review Policies. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListReviewPolicyResultsForHITResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs',
      description:
        ' The <code>ListReviewableHITs</code> operation retrieves the HITs with Status equal to Reviewable or Status equal to Reviewing that belong to the Requester calling the operation. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        HITTypeId: z
          .intersection(
            EntityIdSchema,
            z
              .any()
              .meta({
                description:
                  ' The ID of the HIT type of the HITs to consider for the query. If not specified, all HITs for the Reviewer are considered ',
              }),
          )
          .exactOptional(),
        Status: z
          .intersection(
            ReviewableHITStatusSchema,
            z
              .any()
              .meta({
                description:
                  ' Can be either <code>Reviewable</code> or <code>Reviewing</code>. Reviewable is the default value. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListReviewableHITsResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks',
      description:
        'The <code>ListWorkersBlocks</code> operation retrieves a list of Workers who are blocked from working on your HITs.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListWorkerBlocksResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType',
      description:
        ' The <code>ListWorkersWithQualificationType</code> operation returns all of the Workers that have been associated with a given Qualification type. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        QualificationTypeId: z.intersection(
          EntityIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the Qualification type of the Qualifications to return.',
            }),
        ),
        Status: z
          .intersection(
            QualificationStatusSchema,
            z
              .any()
              .meta({
                description:
                  ' The status of the Qualifications to return. Can be <code>Granted | Revoked</code>. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListWorkersWithQualificationTypeResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117NotifyWorkers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers',
      description:
        ' The <code>NotifyWorkers</code> operation sends an email to one or more Workers that you specify with the Worker ID. You can specify up to 100 Worker IDs to send the same message with a single call to the NotifyWorkers operation. The NotifyWorkers operation will send a notification email to a Worker only if you have previously approved or rejected work from the Worker. ',
      successDescription: 'Success',
    })
    .input(NotifyWorkersRequestSchema)
    .output(NotifyWorkersResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117RejectAssignment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment',
      description:
        '<p> The <code>RejectAssignment</code> operation rejects the results of a completed assignment. </p> <p> You can include an optional feedback message with the rejection, which the Worker can see in the Status section of the web site. When you include a feedback message with the rejection, it helps the Worker understand why the assignment was rejected, and can improve the quality of the results the Worker submits in the future. </p> <p> Only the Requester who created the HIT can reject an assignment for the HIT. </p>',
      successDescription: 'Success',
    })
    .input(RejectAssignmentRequestSchema)
    .output(RejectAssignmentResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequest: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest',
      description:
        "<p> The <code>RejectQualificationRequest</code> operation rejects a user's request for a Qualification. </p> <p> You can provide a text message explaining why the request was rejected. The Worker who made the request can see this message.</p>",
      successDescription: 'Success',
    })
    .input(RejectQualificationRequestRequestSchema)
    .output(RejectQualificationRequestResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117SendBonus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus',
      description:
        " The <code>SendBonus</code> operation issues a payment of money from your account to a Worker. This payment happens separately from the reward you pay to the Worker when you approve the Worker's assignment. The SendBonus operation requires the Worker's ID and the assignment ID as parameters to initiate payment of the bonus. You must include a message that explains the reason for the bonus payment, as the Worker may not be expecting the payment. Amazon Mechanical Turk collects a fee for bonus payments, similar to the HIT listing fee. This operation fails if your account does not have enough funds to pay for both the bonus and the fees. ",
      successDescription: 'Success',
    })
    .input(SendBonusRequestSchema)
    .output(SendBonusResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotification: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification',
      description:
        ' The <code>SendTestEventNotification</code> operation causes Amazon Mechanical Turk to send a notification message as if a HIT event occurred, according to the provided notification specification. This allows you to test notifications without setting up notifications for a real HIT type and trying to trigger them using the website. When you call this operation, the service attempts to send the test notification immediately. ',
      successDescription: 'Success',
    })
    .input(SendTestEventNotificationRequestSchema)
    .output(SendTestEventNotificationResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHIT: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT',
      description:
        ' The <code>UpdateExpirationForHIT</code> operation allows you update the expiration time of a HIT. If you update it to a time in the past, the HIT will be immediately expired. ',
      successDescription: 'Success',
    })
    .input(UpdateExpirationForHITRequestSchema)
    .output(UpdateExpirationForHITResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus',
      description:
        ' The <code>UpdateHITReviewStatus</code> operation updates the status of a HIT. If the status is Reviewable, this operation can update the status to Reviewing, or it can revert a Reviewing HIT back to the Reviewable status. ',
      successDescription: 'Success',
    })
    .input(UpdateHITReviewStatusRequestSchema)
    .output(UpdateHITReviewStatusResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHIT: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT',
      description:
        ' The <code>UpdateHITTypeOfHIT</code> operation allows you to change the HITType properties of a HIT. This operation disassociates the HIT from its old HITType properties and associates it with the new HITType properties. The HIT takes on the properties of the new HITType in place of the old ones. ',
      successDescription: 'Success',
    })
    .input(UpdateHITTypeOfHITRequestSchema)
    .output(UpdateHITTypeOfHITResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings',
      description:
        " The <code>UpdateNotificationSettings</code> operation creates, updates, disables or re-enables notifications for a HIT type. If you call the UpdateNotificationSettings operation for a HIT type that already has a notification specification, the operation replaces the old specification with a new one. You can call the UpdateNotificationSettings operation to enable or disable notifications for the HIT type, without having to modify the notification specification itself by providing updates to the Active status without specifying a new notification specification. To change the Active status of a HIT type's notifications, the HIT type must already have a notification specification, or one must be provided in the same call to <code>UpdateNotificationSettings</code>. ",
      successDescription: 'Success',
    })
    .input(UpdateNotificationSettingsRequestSchema)
    .output(UpdateNotificationSettingsResponseSchema),
  postXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType',
      description:
        '<p> The <code>UpdateQualificationType</code> operation modifies the attributes of an existing Qualification type, which is represented by a QualificationType data structure. Only the owner of a Qualification type can modify its attributes. </p> <p> Most attributes of a Qualification type can be changed after the type has been created. However, the Name and Keywords fields cannot be modified. The RetryDelayInSeconds parameter can be modified or added to change the delay or to enable retries, but RetryDelayInSeconds cannot be used to disable retries. </p> <p> You can use this operation to update the test for a Qualification type. The test is updated based on the values specified for the Test, TestDurationInSeconds and AnswerKey parameters. All three parameters specify the updated test. If you are updating the test for a type, you must specify the Test and TestDurationInSeconds parameters. The AnswerKey parameter is optional; omitting it specifies that the updated test does not have an answer key. </p> <p> If you omit the Test parameter, the test for the Qualification type is unchanged. There is no way to remove a test from a Qualification type that has one. If the type already has a test, you cannot update it to be AutoGranted. If the Qualification type does not have a test and one is provided by an update, the type will henceforth have a test. </p> <p> If you want to update the test duration or answer key for an existing test without changing the questions, you must specify a Test parameter with the original questions, along with the updated values. </p> <p> If you provide an updated Test but no AnswerKey, the new test will not have an answer key. Requests for such Qualifications must be granted manually. </p> <p> You can also update the AutoGranted and AutoGrantedValue attributes of the Qualification type.</p>',
      successDescription: 'Success',
    })
    .input(UpdateQualificationTypeRequestSchema)
    .output(UpdateQualificationTypeResponseSchema),
}
