import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AcceptPageRequestSchema,
  AcceptPageResultSchema,
  ActivateContactChannelRequestSchema,
  ActivateContactChannelResultSchema,
  ContactAliasSchema,
  ContactTypeSchema,
  CreateContactChannelRequestSchema,
  CreateContactChannelResultSchema,
  CreateContactRequestSchema,
  CreateContactResultSchema,
  CreateRotationOverrideRequestSchema,
  CreateRotationOverrideResultSchema,
  CreateRotationRequestSchema,
  CreateRotationResultSchema,
  DateTimeSchema,
  DeactivateContactChannelRequestSchema,
  DeactivateContactChannelResultSchema,
  DeleteContactChannelRequestSchema,
  DeleteContactChannelResultSchema,
  DeleteContactRequestSchema,
  DeleteContactResultSchema,
  DeleteRotationOverrideRequestSchema,
  DeleteRotationOverrideResultSchema,
  DeleteRotationRequestSchema,
  DeleteRotationResultSchema,
  DescribeEngagementRequestSchema,
  DescribeEngagementResultSchema,
  DescribePageRequestSchema,
  DescribePageResultSchema,
  GetContactChannelRequestSchema,
  GetContactChannelResultSchema,
  GetContactPolicyRequestSchema,
  GetContactPolicyResultSchema,
  GetContactRequestSchema,
  GetContactResultSchema,
  GetRotationOverrideRequestSchema,
  GetRotationOverrideResultSchema,
  GetRotationRequestSchema,
  GetRotationResultSchema,
  IncidentIdSchema,
  ListContactChannelsResultSchema,
  ListContactsResultSchema,
  ListEngagementsResultSchema,
  ListPageReceiptsResultSchema,
  ListPageResolutionsResultSchema,
  ListPagesByContactResultSchema,
  ListPagesByEngagementResultSchema,
  ListPreviewRotationShiftsResultSchema,
  ListRotationOverridesResultSchema,
  ListRotationShiftsResultSchema,
  ListRotationsResultSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResultSchema,
  OverrideListSchema,
  PutContactPolicyRequestSchema,
  PutContactPolicyResultSchema,
  RecurrenceSettingsSchema,
  RotationNameSchema,
  RotationPreviewMemberListSchema,
  SendActivationCodeRequestSchema,
  SendActivationCodeResultSchema,
  SsmContactsArnSchema,
  StartEngagementRequestSchema,
  StartEngagementResultSchema,
  StopEngagementRequestSchema,
  StopEngagementResultSchema,
  TagResourceRequestSchema,
  TagResourceResultSchema,
  TimeRangeSchema,
  TimeZoneIdSchema,
  UntagResourceRequestSchema,
  UntagResourceResultSchema,
  UpdateContactChannelRequestSchema,
  UpdateContactChannelResultSchema,
  UpdateContactRequestSchema,
  UpdateContactResultSchema,
  UpdateRotationRequestSchema,
  UpdateRotationResultSchema,
} from './components'

export const contract = {
  postXAmzTargetSSMContactsAcceptPage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.AcceptPage',
      description: 'Used to acknowledge an engagement to a contact channel during an incident.',
      successDescription: 'Success',
    })
    .input(AcceptPageRequestSchema)
    .output(AcceptPageResultSchema),
  postXAmzTargetSSMContactsActivateContactChannel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.ActivateContactChannel',
      description:
        "Activates a contact's contact channel. Incident Manager can't engage a contact until the contact channel has been activated.",
      successDescription: 'Success',
    })
    .input(ActivateContactChannelRequestSchema)
    .output(ActivateContactChannelResultSchema),
  postXAmzTargetSSMContactsCreateContact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.CreateContact',
      description:
        'Contacts are either the contacts that Incident Manager engages during an incident or the escalation plans that Incident Manager uses to engage contacts in phases during an incident.',
      successDescription: 'Success',
    })
    .input(CreateContactRequestSchema)
    .output(CreateContactResultSchema),
  postXAmzTargetSSMContactsCreateContactChannel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.CreateContactChannel',
      description:
        'A contact channel is the method that Incident Manager uses to engage your contact.',
      successDescription: 'Success',
    })
    .input(CreateContactChannelRequestSchema)
    .output(CreateContactChannelResultSchema),
  postXAmzTargetSSMContactsCreateRotation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.CreateRotation',
      description: 'Creates a rotation in an on-call schedule.',
      successDescription: 'Success',
    })
    .input(CreateRotationRequestSchema)
    .output(CreateRotationResultSchema),
  postXAmzTargetSSMContactsCreateRotationOverride: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.CreateRotationOverride',
      description: 'Creates an override for a rotation in an on-call schedule.',
      successDescription: 'Success',
    })
    .input(CreateRotationOverrideRequestSchema)
    .output(CreateRotationOverrideResultSchema),
  postXAmzTargetSSMContactsDeactivateContactChannel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.DeactivateContactChannel',
      description:
        'To no longer receive Incident Manager engagements to a contact channel, you can deactivate the channel.',
      successDescription: 'Success',
    })
    .input(DeactivateContactChannelRequestSchema)
    .output(DeactivateContactChannelResultSchema),
  postXAmzTargetSSMContactsDeleteContact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.DeleteContact',
      description:
        'To remove a contact from Incident Manager, you can delete the contact. Deleting a contact removes them from all escalation plans and related response plans. Deleting an escalation plan removes it from all related response plans. You will have to recreate the contact and its contact channels before you can use it again.',
      successDescription: 'Success',
    })
    .input(DeleteContactRequestSchema)
    .output(DeleteContactResultSchema),
  postXAmzTargetSSMContactsDeleteContactChannel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.DeleteContactChannel',
      description:
        "To no longer receive engagements on a contact channel, you can delete the channel from a contact. Deleting the contact channel removes it from the contact's engagement plan. If you delete the only contact channel for a contact, you won't be able to engage that contact during an incident.",
      successDescription: 'Success',
    })
    .input(DeleteContactChannelRequestSchema)
    .output(DeleteContactChannelResultSchema),
  postXAmzTargetSSMContactsDeleteRotation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.DeleteRotation',
      description:
        'Deletes a rotation from the system. If a rotation belongs to more than one on-call schedule, this operation deletes it from all of them.',
      successDescription: 'Success',
    })
    .input(DeleteRotationRequestSchema)
    .output(DeleteRotationResultSchema),
  postXAmzTargetSSMContactsDeleteRotationOverride: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.DeleteRotationOverride',
      description: 'Deletes an existing override for an on-call rotation.',
      successDescription: 'Success',
    })
    .input(DeleteRotationOverrideRequestSchema)
    .output(DeleteRotationOverrideResultSchema),
  postXAmzTargetSSMContactsDescribeEngagement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.DescribeEngagement',
      description:
        'Incident Manager uses engagements to engage contacts and escalation plans during an incident. Use this command to describe the engagement that occurred during an incident.',
      successDescription: 'Success',
    })
    .input(DescribeEngagementRequestSchema)
    .output(DescribeEngagementResultSchema),
  postXAmzTargetSSMContactsDescribePage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.DescribePage',
      description: 'Lists details of the engagement to a contact channel.',
      successDescription: 'Success',
    })
    .input(DescribePageRequestSchema)
    .output(DescribePageResultSchema),
  postXAmzTargetSSMContactsGetContact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.GetContact',
      description: 'Retrieves information about the specified contact or escalation plan.',
      successDescription: 'Success',
    })
    .input(GetContactRequestSchema)
    .output(GetContactResultSchema),
  postXAmzTargetSSMContactsGetContactChannel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.GetContactChannel',
      description: 'List details about a specific contact channel.',
      successDescription: 'Success',
    })
    .input(GetContactChannelRequestSchema)
    .output(GetContactChannelResultSchema),
  postXAmzTargetSSMContactsGetContactPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.GetContactPolicy',
      description:
        'Retrieves the resource policies attached to the specified contact or escalation plan.',
      successDescription: 'Success',
    })
    .input(GetContactPolicyRequestSchema)
    .output(GetContactPolicyResultSchema),
  postXAmzTargetSSMContactsGetRotation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.GetRotation',
      description: 'Retrieves information about an on-call rotation.',
      successDescription: 'Success',
    })
    .input(GetRotationRequestSchema)
    .output(GetRotationResultSchema),
  postXAmzTargetSSMContactsGetRotationOverride: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.GetRotationOverride',
      description: 'Retrieves information about an override to an on-call rotation.',
      successDescription: 'Success',
    })
    .input(GetRotationOverrideRequestSchema)
    .output(GetRotationOverrideResultSchema),
  postXAmzTargetSSMContactsListContactChannels: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.ListContactChannels',
      description: 'Lists all contact channels for the specified contact.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ContactId: z.intersection(
          SsmContactsArnSchema,
          z.any().meta({ description: 'The Amazon Resource Name (ARN) of the contact.' }),
        ),
      }),
    )
    .output(ListContactChannelsResultSchema),
  postXAmzTargetSSMContactsListContacts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.ListContacts',
      description: 'Lists all contacts and escalation plans in Incident Manager.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AliasPrefix: z
          .intersection(
            ContactAliasSchema,
            z
              .any()
              .meta({
                description:
                  "Used to list only contacts who's aliases start with the specified prefix.",
              }),
          )
          .exactOptional(),
        Type: z
          .intersection(
            ContactTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of contact. A contact is type <code>PERSONAL</code> and an escalation plan is type <code>ESCALATION</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListContactsResultSchema),
  postXAmzTargetSSMContactsListEngagements: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.ListEngagements',
      description: 'Lists all engagements that have happened in an incident.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        IncidentId: z
          .intersection(
            IncidentIdSchema,
            z
              .any()
              .meta({
                description:
                  "The Amazon Resource Name (ARN) of the incident you're listing engagements for.",
              }),
          )
          .exactOptional(),
        TimeRangeValue: z
          .intersection(
            TimeRangeSchema,
            z.any().meta({ description: 'The time range to lists engagements for an incident.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEngagementsResultSchema),
  postXAmzTargetSSMContactsListPageReceipts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.ListPageReceipts',
      description: 'Lists all of the engagements to contact channels that have been acknowledged.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        PageId: z.intersection(
          SsmContactsArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the engagement to a specific contact channel.',
            }),
        ),
      }),
    )
    .output(ListPageReceiptsResultSchema),
  postXAmzTargetSSMContactsListPageResolutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.ListPageResolutions',
      description:
        'Returns the resolution path of an engagement. For example, the escalation plan engaged in an incident might target an on-call schedule that includes several contacts in a rotation, but just one contact on-call when the incident starts. The resolution path indicates the hierarchy of <i>escalation plan &gt; on-call schedule &gt; contact</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        PageId: z.intersection(
          SsmContactsArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the contact engaged for the incident.',
            }),
        ),
      }),
    )
    .output(ListPageResolutionsResultSchema),
  postXAmzTargetSSMContactsListPagesByContact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.ListPagesByContact',
      description: "Lists the engagements to a contact's contact channels.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ContactId: z.intersection(
          SsmContactsArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the contact you are retrieving engagements for.',
            }),
        ),
      }),
    )
    .output(ListPagesByContactResultSchema),
  postXAmzTargetSSMContactsListPagesByEngagement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.ListPagesByEngagement',
      description: 'Lists the engagements to contact channels that occurred by engaging a contact.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        EngagementId: z.intersection(
          SsmContactsArnSchema,
          z.any().meta({ description: 'The Amazon Resource Name (ARN) of the engagement.' }),
        ),
      }),
    )
    .output(ListPagesByEngagementResultSchema),
  postXAmzTargetSSMContactsListPreviewRotationShifts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.ListPreviewRotationShifts',
      description:
        '<p>Returns a list of shifts based on rotation configuration parameters.</p> <note> <p>The Incident Manager primarily uses this operation to populate the <b>Preview</b> calendar. It is not typically run by end users.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        RotationStartTime: z
          .intersection(
            DateTimeSchema,
            z
              .any()
              .meta({
                description:
                  'The date and time a rotation would begin. The first shift is calculated from this date and time.',
              }),
          )
          .exactOptional(),
        StartTime: z
          .intersection(
            DateTimeSchema,
            z
              .any()
              .meta({
                description:
                  'Used to filter the range of calculated shifts before sending the response back to the user. ',
              }),
          )
          .exactOptional(),
        EndTime: z.intersection(
          DateTimeSchema,
          z.any().meta({ description: 'The date and time a rotation shift would end.' }),
        ),
        Members: z.intersection(
          RotationPreviewMemberListSchema,
          z.any().meta({ description: 'The contacts that would be assigned to a rotation.' }),
        ),
        TimeZoneId: z.intersection(
          TimeZoneIdSchema,
          z
            .any()
            .meta({
              description:
                'The time zone the rotation’s activity would be based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". ',
            }),
        ),
        Recurrence: z.intersection(
          RecurrenceSettingsSchema,
          z
            .any()
            .meta({
              description:
                'Information about how long a rotation would last before restarting at the beginning of the shift order.',
            }),
        ),
        Overrides: z
          .intersection(
            OverrideListSchema,
            z
              .any()
              .meta({
                description: 'Information about changes that would be made in a rotation override.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListPreviewRotationShiftsResultSchema),
  postXAmzTargetSSMContactsListRotationOverrides: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.ListRotationOverrides',
      description: 'Retrieves a list of overrides currently specified for an on-call rotation.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        RotationId: z.intersection(
          SsmContactsArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the rotation to retrieve information about.',
            }),
        ),
        StartTime: z.intersection(
          DateTimeSchema,
          z
            .any()
            .meta({
              description:
                'The date and time for the beginning of a time range for listing overrides.',
            }),
        ),
        EndTime: z.intersection(
          DateTimeSchema,
          z
            .any()
            .meta({
              description: 'The date and time for the end of a time range for listing overrides.',
            }),
        ),
      }),
    )
    .output(ListRotationOverridesResultSchema),
  postXAmzTargetSSMContactsListRotationShifts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.ListRotationShifts',
      description: 'Returns a list of shifts generated by an existing rotation in the system.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        RotationId: z.intersection(
          SsmContactsArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the rotation to retrieve shift information about. ',
            }),
        ),
        StartTime: z
          .intersection(
            DateTimeSchema,
            z
              .any()
              .meta({
                description:
                  'The date and time for the beginning of the time range to list shifts for.',
              }),
          )
          .exactOptional(),
        EndTime: z.intersection(
          DateTimeSchema,
          z
            .any()
            .meta({
              description: 'The date and time for the end of the time range to list shifts for.',
            }),
        ),
      }),
    )
    .output(ListRotationShiftsResultSchema),
  postXAmzTargetSSMContactsListRotations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.ListRotations',
      description: 'Retrieves a list of on-call rotations.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        RotationNamePrefix: z
          .intersection(
            RotationNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter to include rotations in list results based on their common prefix. For example, entering prod returns a list of all rotation names that begin with <code>prod</code>, such as <code>production</code> and <code>prod-1</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListRotationsResultSchema),
  postXAmzTargetSSMContactsListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.ListTagsForResource',
      description: 'Lists the tags of an escalation plan or contact.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResultSchema),
  postXAmzTargetSSMContactsPutContactPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.PutContactPolicy',
      description:
        'Adds a resource policy to the specified contact or escalation plan. The resource policy is used to share the contact or escalation plan using Resource Access Manager (RAM). For more information about cross-account sharing, see <a href="https://docs.aws.amazon.com/incident-manager/latest/userguide/xa.html">Setting up cross-account functionality</a>.',
      successDescription: 'Success',
    })
    .input(PutContactPolicyRequestSchema)
    .output(PutContactPolicyResultSchema),
  postXAmzTargetSSMContactsSendActivationCode: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.SendActivationCode',
      description:
        "Sends an activation code to a contact channel. The contact can use this code to activate the contact channel in the console or with the <code>ActivateChannel</code> operation. Incident Manager can't engage a contact channel until it has been activated.",
      successDescription: 'Success',
    })
    .input(SendActivationCodeRequestSchema)
    .output(SendActivationCodeResultSchema),
  postXAmzTargetSSMContactsStartEngagement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.StartEngagement',
      description:
        'Starts an engagement to a contact or escalation plan. The engagement engages each contact specified in the incident.',
      successDescription: 'Success',
    })
    .input(StartEngagementRequestSchema)
    .output(StartEngagementResultSchema),
  postXAmzTargetSSMContactsStopEngagement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.StopEngagement',
      description:
        "Stops an engagement before it finishes the final stage of the escalation plan or engagement plan. Further contacts aren't engaged.",
      successDescription: 'Success',
    })
    .input(StopEngagementRequestSchema)
    .output(StopEngagementResultSchema),
  postXAmzTargetSSMContactsTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.TagResource',
      description:
        'Tags a contact or escalation plan. You can tag only contacts and escalation plans in the first region of your replication set.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResultSchema),
  postXAmzTargetSSMContactsUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.UntagResource',
      description: 'Removes tags from the specified resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResultSchema),
  postXAmzTargetSSMContactsUpdateContact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.UpdateContact',
      description: 'Updates the contact or escalation plan specified.',
      successDescription: 'Success',
    })
    .input(UpdateContactRequestSchema)
    .output(UpdateContactResultSchema),
  postXAmzTargetSSMContactsUpdateContactChannel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.UpdateContactChannel',
      description: "Updates a contact's contact channel.",
      successDescription: 'Success',
    })
    .input(UpdateContactChannelRequestSchema)
    .output(UpdateContactChannelResultSchema),
  postXAmzTargetSSMContactsUpdateRotation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SSMContacts.UpdateRotation',
      description: 'Updates the information specified for an on-call rotation.',
      successDescription: 'Success',
    })
    .input(UpdateRotationRequestSchema)
    .output(UpdateRotationResultSchema),
}
