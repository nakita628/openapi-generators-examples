import { oc } from '@orpc/contract'
import * as z from 'zod'
import { GroupsSchema } from './components'

export const contract = {
  getGroupUniqueId: oc
    .route({
      method: 'GET',
      path: '/{groupUniqueId}',
      tags: ['groups'],
      description: 'Gets one resource by id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupUniqueId: z.string(),
        alt: z.enum(['atom', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    )
    .output(GroupsSchema),
  putGroupUniqueId: oc
    .route({
      method: 'PUT',
      path: '/{groupUniqueId}',
      tags: ['groups'],
      description: 'Updates an existing resource.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupUniqueId: z.string(),
        alt: z.enum(['atom', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        allowExternalMembers: z
          .string()
          .meta({
            description:
              'Identifies whether members external to your organization can join the group. Possible values are:  \n- true: G Suite users external to your organization can become members of this group. \n- false: Users not belonging to the organization are not allowed to become members of this group.',
          })
          .exactOptional(),
        allowGoogleCommunication: z
          .string()
          .meta({
            description:
              'Deprecated. Allows Google to contact administrator of the group.  \n- true: Allow Google to contact managers of this group. Occasionally Google may send updates on the latest features, ask for input on new features, or ask for permission to highlight your group. \n- false: Google can not contact managers of this group.',
          })
          .exactOptional(),
        allowWebPosting: z
          .string()
          .meta({
            description:
              'Allows posting from web. Possible values are:  \n- true: Allows any member to post to the group forum. \n- false: Members only use Gmail to communicate with the group.',
          })
          .exactOptional(),
        archiveOnly: z
          .string()
          .meta({
            description:
              'Allows the group to be archived only. Possible values are:  \n- true: Group is archived and the group is inactive. New messages to this group are rejected. The older archived messages are browseable and searchable.  \n- If true, the whoCanPostMessage property is set to NONE_CAN_POST.  \n- If reverted from true to false, whoCanPostMessages is set to ALL_MANAGERS_CAN_POST.  \n- false: The group is active and can receive messages.  \n- When false, updating whoCanPostMessage to NONE_CAN_POST, results in an error.',
          })
          .exactOptional(),
        customFooterText: z
          .string()
          .meta({
            description:
              'Set the content of custom footer text. The maximum number of characters is 1,000.',
          })
          .exactOptional(),
        customReplyTo: z
          .string()
          .meta({
            description:
              "An email address used when replying to a message if the replyTo property is set to REPLY_TO_CUSTOM. This address is defined by an account administrator.  \n- When the group's ReplyTo property is set to REPLY_TO_CUSTOM, the customReplyTo property holds a custom email address used when replying to a message. \n- If the group's ReplyTo property is set to REPLY_TO_CUSTOM, the customReplyTo property must have a text value or an error is returned.",
          })
          .exactOptional(),
        customRolesEnabledForSettingsToBeMerged: z
          .string()
          .meta({
            description:
              "Specifies whether the group has a custom role that's included in one of the settings being merged. This field is read-only and update/patch requests to it are ignored. Possible values are:  \n- true \n- false",
          })
          .exactOptional(),
        defaultMessageDenyNotificationText: z
          .string()
          .meta({
            description:
              "When a message is rejected, this is text for the rejection notification sent to the message's author. By default, this property is empty and has no value in the API's response body. The maximum notification text size is 10,000 characters. Note: Requires sendMessageDenyNotification property to be true.",
          })
          .exactOptional(),
        default_sender: z
          .string()
          .meta({
            description:
              'Default sender for members who can post messages as the group. Possible values are: - `DEFAULT_SELF`: By default messages will be sent from the user - `GROUP`: By default messages will be sent from the group',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Description of the group. This property value may be an empty string if no group description has been entered. If entered, the maximum group description is no more than 300 characters.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              "The group's email address. This property can be updated using the Directory API. Note: Only a group owner can change a group's email address. A group manager can't do this.\nWhen you change your group's address using the Directory API or the control panel, you are changing the address your subscribers use to send email and the web address people use to access your group. People can't reach your group by visiting the old address.",
          })
          .exactOptional(),
        enableCollaborativeInbox: z
          .string()
          .meta({
            description:
              'Specifies whether a collaborative inbox will remain turned on for the group. Possible values are:  \n- true \n- false',
          })
          .exactOptional(),
        favoriteRepliesOnTop: z
          .string()
          .meta({
            description:
              'Indicates if favorite replies should be displayed above other replies.  \n- true: Favorite replies will be displayed above other replies. \n- false: Favorite replies will not be displayed above other replies.',
          })
          .exactOptional(),
        includeCustomFooter: z
          .string()
          .meta({
            description:
              'Whether to include custom footer. Possible values are:  \n- true \n- false',
          })
          .exactOptional(),
        includeInGlobalAddressList: z
          .string()
          .meta({
            description:
              'Enables the group to be included in the Global Address List. For more information, see the help center. Possible values are:  \n- true: Group is included in the Global Address List. \n- false: Group is not included in the Global Address List.',
          })
          .exactOptional(),
        isArchived: z
          .string()
          .meta({
            description:
              'Allows the Group contents to be archived. Possible values are:  \n- true: Archive messages sent to the group. \n- false: Do not keep an archive of messages sent to this group. If false, previously archived messages remain in the archive.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('groupsSettings#groups')
          .meta({ description: 'The type of the resource. It is always groupsSettings#groups.' })
          .exactOptional(),
        maxMessageBytes: z
          .int32()
          .meta({ description: 'Deprecated. The maximum size of a message is 25Mb.' })
          .exactOptional(),
        membersCanPostAsTheGroup: z
          .string()
          .meta({
            description:
              "Enables members to post messages as the group. Possible values are:  \n- true: Group member can post messages using the group's email address instead of their own email address. Message appear to originate from the group itself. Note: When true, any message moderation settings on individual users or new members do not apply to posts made on behalf of the group. \n- false: Members can not post in behalf of the group's email address.",
          })
          .exactOptional(),
        messageDisplayFont: z
          .string()
          .meta({
            description:
              'Deprecated. The default message display font always has a value of "DEFAULT_FONT".',
          })
          .exactOptional(),
        messageModerationLevel: z
          .string()
          .meta({
            description:
              "Moderation level of incoming messages. Possible values are:  \n- MODERATE_ALL_MESSAGES: All messages are sent to the group owner's email address for approval. If approved, the message is sent to the group. \n- MODERATE_NON_MEMBERS: All messages from non group members are sent to the group owner's email address for approval. If approved, the message is sent to the group. \n- MODERATE_NEW_MEMBERS: All messages from new members are sent to the group owner's email address for approval. If approved, the message is sent to the group. \n- MODERATE_NONE: No moderator approval is required. Messages are delivered directly to the group. Note: When the whoCanPostMessage is set to ANYONE_CAN_POST, we recommend the messageModerationLevel be set to MODERATE_NON_MEMBERS to protect the group from possible spam.\nWhen memberCanPostAsTheGroup is true, any message moderation settings on individual users or new members will not apply to posts made on behalf of the group.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the group, which has a maximum size of 75 characters.' })
          .exactOptional(),
        primaryLanguage: z
          .string()
          .meta({
            description:
              "The primary language for group. For a group's primary language use the language tags from the G Suite languages found at G Suite Email Settings API Email Language Tags.",
          })
          .exactOptional(),
        replyTo: z
          .string()
          .meta({
            description:
              "Specifies who receives the default reply. Possible values are:  \n- REPLY_TO_CUSTOM: For replies to messages, use the group's custom email address.\nWhen the group's ReplyTo property is set to REPLY_TO_CUSTOM, the customReplyTo property holds the custom email address used when replying to a message. If the group's ReplyTo property is set to REPLY_TO_CUSTOM, the customReplyTo property must have a value. Otherwise an error is returned.\n \n- REPLY_TO_SENDER: The reply sent to author of message. \n- REPLY_TO_LIST: This reply message is sent to the group. \n- REPLY_TO_OWNER: The reply is sent to the owner(s) of the group. This does not include the group's managers. \n- REPLY_TO_IGNORE: Group users individually decide where the message reply is sent. \n- REPLY_TO_MANAGERS: This reply message is sent to the group's managers, which includes all managers and the group owner.",
          })
          .exactOptional(),
        sendMessageDenyNotification: z
          .string()
          .meta({
            description:
              "Allows a member to be notified if the member's message to the group is denied by the group owner. Possible values are:  \n- true: When a message is rejected, send the deny message notification to the message author.\nThe defaultMessageDenyNotificationText property is dependent on the sendMessageDenyNotification property being true.\n \n- false: When a message is rejected, no notification is sent.",
          })
          .exactOptional(),
        showInGroupDirectory: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanDiscoverGroup setting. Allows the group to be visible in the Groups Directory. Possible values are:  \n- true: All groups in the account are listed in the Groups directory. \n- false: All groups in the account are not listed in the directory.',
          })
          .exactOptional(),
        spamModerationLevel: z
          .string()
          .meta({
            description:
              'Specifies moderation levels for messages detected as spam. Possible values are:  \n- ALLOW: Post the message to the group. \n- MODERATE: Send the message to the moderation queue. This is the default. \n- SILENTLY_MODERATE: Send the message to the moderation queue, but do not send notification to moderators. \n- REJECT: Immediately reject the message.',
          })
          .exactOptional(),
        whoCanAdd: z
          .string()
          .meta({
            description:
              "Deprecated. This is merged into the new whoCanModerateMembers setting. Permissions to add members. Possible values are:  \n- ALL_MEMBERS_CAN_ADD: Managers and members can directly add new members. \n- ALL_MANAGERS_CAN_ADD: Only managers can directly add new members. this includes the group's owner. \n- ALL_OWNERS_CAN_ADD: Only owners can directly add new members. \n- NONE_CAN_ADD: No one can directly add new members.",
          })
          .exactOptional(),
        whoCanAddReferences: z
          .string()
          .meta({
            description:
              'Deprecated. This functionality is no longer supported in the Google Groups UI. The value is always "NONE".',
          })
          .exactOptional(),
        whoCanApproveMembers: z
          .string()
          .meta({
            description:
              'Specifies who can approve members who ask to join groups. This permission will be deprecated once it is merged into the new whoCanModerateMembers setting. Possible values are:  \n- ALL_MEMBERS_CAN_APPROVE \n- ALL_MANAGERS_CAN_APPROVE \n- ALL_OWNERS_CAN_APPROVE \n- NONE_CAN_APPROVE',
          })
          .exactOptional(),
        whoCanApproveMessages: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can approve pending messages in the moderation queue. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanAssignTopics: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to assign topics in a forum to another user. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanAssistContent: z
          .string()
          .meta({
            description:
              'Specifies who can moderate metadata. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanBanUsers: z
          .string()
          .meta({
            description:
              'Specifies who can deny membership to users. This permission will be deprecated once it is merged into the new whoCanModerateMembers setting. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanContactOwner: z
          .string()
          .meta({
            description:
              'Permission to contact owner of the group via web UI. Possible values are:  \n- ALL_IN_DOMAIN_CAN_CONTACT \n- ALL_MANAGERS_CAN_CONTACT \n- ALL_MEMBERS_CAN_CONTACT \n- ANYONE_CAN_CONTACT \n- ALL_OWNERS_CAN_CONTACT',
          })
          .exactOptional(),
        whoCanDeleteAnyPost: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can delete replies to topics. (Authors can always delete their own posts). Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanDeleteTopics: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can delete topics. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanDiscoverGroup: z
          .string()
          .meta({
            description:
              'Specifies the set of users for whom this group is discoverable. Possible values are:  \n- ANYONE_CAN_DISCOVER \n- ALL_IN_DOMAIN_CAN_DISCOVER \n- ALL_MEMBERS_CAN_DISCOVER',
          })
          .exactOptional(),
        whoCanEnterFreeFormTags: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to enter free form tags for topics in a forum. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanHideAbuse: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can hide posts by reporting them as abuse. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanInvite: z
          .string()
          .meta({
            description:
              "Deprecated. This is merged into the new whoCanModerateMembers setting. Permissions to invite new members. Possible values are:  \n- ALL_MEMBERS_CAN_INVITE: Managers and members can invite a new member candidate. \n- ALL_MANAGERS_CAN_INVITE: Only managers can invite a new member. This includes the group's owner. \n- ALL_OWNERS_CAN_INVITE: Only owners can invite a new member. \n- NONE_CAN_INVITE: No one can invite a new member candidate.",
          })
          .exactOptional(),
        whoCanJoin: z
          .string()
          .meta({
            description:
              "Permission to join group. Possible values are:  \n- ANYONE_CAN_JOIN: Anyone in the account domain can join. This includes accounts with multiple domains. \n- ALL_IN_DOMAIN_CAN_JOIN: Any Internet user who is outside your domain can access your Google Groups service and view the list of groups in your Groups directory. Warning: Group owners can add external addresses, outside of the domain to their groups. They can also allow people outside your domain to join their groups. If you later disable this option, any external addresses already added to users' groups remain in those groups. \n- INVITED_CAN_JOIN: Candidates for membership can be invited to join.  \n- CAN_REQUEST_TO_JOIN: Non members can request an invitation to join.",
          })
          .exactOptional(),
        whoCanLeaveGroup: z
          .string()
          .meta({
            description:
              'Permission to leave the group. Possible values are:  \n- ALL_MANAGERS_CAN_LEAVE \n- ALL_MEMBERS_CAN_LEAVE \n- NONE_CAN_LEAVE',
          })
          .exactOptional(),
        whoCanLockTopics: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can prevent users from posting replies to topics. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanMakeTopicsSticky: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can make topics appear at the top of the topic list. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanMarkDuplicate: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to mark a topic as a duplicate of another topic. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanMarkFavoriteReplyOnAnyTopic: z
          .string()
          .meta({
            description:
              "Deprecated. This is merged into the new whoCanAssistContent setting. Permission to mark any other user's post as a favorite reply. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE",
          })
          .exactOptional(),
        whoCanMarkFavoriteReplyOnOwnTopic: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to mark a post for a topic they started as a favorite reply. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanMarkNoResponseNeeded: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to mark a topic as not needing a response. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanModerateContent: z
          .string()
          .meta({
            description:
              'Specifies who can moderate content. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanModerateMembers: z
          .string()
          .meta({
            description:
              'Specifies who can manage members. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanModifyMembers: z
          .string()
          .meta({
            description:
              "Deprecated. This is merged into the new whoCanModerateMembers setting. Specifies who can change group members' roles. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE",
          })
          .exactOptional(),
        whoCanModifyTagsAndCategories: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to change tags and categories. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanMoveTopicsIn: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can move topics into the group or forum. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanMoveTopicsOut: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can move topics out of the group or forum. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanPostAnnouncements: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can post announcements, a special topic type. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanPostMessage: z
          .string()
          .meta({
            description:
              'Permissions to post messages. Possible values are:  \n- NONE_CAN_POST: The group is disabled and archived. No one can post a message to this group.  \n- When archiveOnly is false, updating whoCanPostMessage to NONE_CAN_POST, results in an error. \n- If archiveOnly is reverted from true to false, whoCanPostMessages is set to ALL_MANAGERS_CAN_POST.  \n- ALL_MANAGERS_CAN_POST: Managers, including group owners, can post messages. \n- ALL_MEMBERS_CAN_POST: Any group member can post a message. \n- ALL_OWNERS_CAN_POST: Only group owners can post a message. \n- ALL_IN_DOMAIN_CAN_POST: Anyone in the account can post a message.  \n- ANYONE_CAN_POST: Any Internet user who outside your account can access your Google Groups service and post a message. Note: When whoCanPostMessage is set to ANYONE_CAN_POST, we recommend the messageModerationLevel be set to MODERATE_NON_MEMBERS to protect the group from possible spam.',
          })
          .exactOptional(),
        whoCanTakeTopics: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to take topics in a forum. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanUnassignTopic: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to unassign any topic in a forum. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanUnmarkFavoriteReplyOnAnyTopic: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to unmark any post from a favorite reply. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanViewGroup: z
          .string()
          .meta({
            description:
              "Permissions to view group messages. Possible values are:  \n- ANYONE_CAN_VIEW: Any Internet user can view the group's messages.  \n- ALL_IN_DOMAIN_CAN_VIEW: Anyone in your account can view this group's messages. \n- ALL_MEMBERS_CAN_VIEW: All group members can view the group's messages. \n- ALL_MANAGERS_CAN_VIEW: Any group manager can view this group's messages.",
          })
          .exactOptional(),
        whoCanViewMembership: z
          .string()
          .meta({
            description:
              'Permissions to view membership. Possible values are:  \n- ALL_IN_DOMAIN_CAN_VIEW: Anyone in the account can view the group members list.\nIf a group already has external members, those members can still send email to this group.\n \n- ALL_MEMBERS_CAN_VIEW: The group members can view the group members list. \n- ALL_MANAGERS_CAN_VIEW: The group managers can view group members list.',
          })
          .exactOptional(),
      }),
    )
    .output(GroupsSchema),
  patchGroupUniqueId: oc
    .route({
      method: 'PATCH',
      path: '/{groupUniqueId}',
      tags: ['groups'],
      description: 'Updates an existing resource. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupUniqueId: z.string(),
        alt: z.enum(['atom', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        allowExternalMembers: z
          .string()
          .meta({
            description:
              'Identifies whether members external to your organization can join the group. Possible values are:  \n- true: G Suite users external to your organization can become members of this group. \n- false: Users not belonging to the organization are not allowed to become members of this group.',
          })
          .exactOptional(),
        allowGoogleCommunication: z
          .string()
          .meta({
            description:
              'Deprecated. Allows Google to contact administrator of the group.  \n- true: Allow Google to contact managers of this group. Occasionally Google may send updates on the latest features, ask for input on new features, or ask for permission to highlight your group. \n- false: Google can not contact managers of this group.',
          })
          .exactOptional(),
        allowWebPosting: z
          .string()
          .meta({
            description:
              'Allows posting from web. Possible values are:  \n- true: Allows any member to post to the group forum. \n- false: Members only use Gmail to communicate with the group.',
          })
          .exactOptional(),
        archiveOnly: z
          .string()
          .meta({
            description:
              'Allows the group to be archived only. Possible values are:  \n- true: Group is archived and the group is inactive. New messages to this group are rejected. The older archived messages are browseable and searchable.  \n- If true, the whoCanPostMessage property is set to NONE_CAN_POST.  \n- If reverted from true to false, whoCanPostMessages is set to ALL_MANAGERS_CAN_POST.  \n- false: The group is active and can receive messages.  \n- When false, updating whoCanPostMessage to NONE_CAN_POST, results in an error.',
          })
          .exactOptional(),
        customFooterText: z
          .string()
          .meta({
            description:
              'Set the content of custom footer text. The maximum number of characters is 1,000.',
          })
          .exactOptional(),
        customReplyTo: z
          .string()
          .meta({
            description:
              "An email address used when replying to a message if the replyTo property is set to REPLY_TO_CUSTOM. This address is defined by an account administrator.  \n- When the group's ReplyTo property is set to REPLY_TO_CUSTOM, the customReplyTo property holds a custom email address used when replying to a message. \n- If the group's ReplyTo property is set to REPLY_TO_CUSTOM, the customReplyTo property must have a text value or an error is returned.",
          })
          .exactOptional(),
        customRolesEnabledForSettingsToBeMerged: z
          .string()
          .meta({
            description:
              "Specifies whether the group has a custom role that's included in one of the settings being merged. This field is read-only and update/patch requests to it are ignored. Possible values are:  \n- true \n- false",
          })
          .exactOptional(),
        defaultMessageDenyNotificationText: z
          .string()
          .meta({
            description:
              "When a message is rejected, this is text for the rejection notification sent to the message's author. By default, this property is empty and has no value in the API's response body. The maximum notification text size is 10,000 characters. Note: Requires sendMessageDenyNotification property to be true.",
          })
          .exactOptional(),
        default_sender: z
          .string()
          .meta({
            description:
              'Default sender for members who can post messages as the group. Possible values are: - `DEFAULT_SELF`: By default messages will be sent from the user - `GROUP`: By default messages will be sent from the group',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Description of the group. This property value may be an empty string if no group description has been entered. If entered, the maximum group description is no more than 300 characters.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              "The group's email address. This property can be updated using the Directory API. Note: Only a group owner can change a group's email address. A group manager can't do this.\nWhen you change your group's address using the Directory API or the control panel, you are changing the address your subscribers use to send email and the web address people use to access your group. People can't reach your group by visiting the old address.",
          })
          .exactOptional(),
        enableCollaborativeInbox: z
          .string()
          .meta({
            description:
              'Specifies whether a collaborative inbox will remain turned on for the group. Possible values are:  \n- true \n- false',
          })
          .exactOptional(),
        favoriteRepliesOnTop: z
          .string()
          .meta({
            description:
              'Indicates if favorite replies should be displayed above other replies.  \n- true: Favorite replies will be displayed above other replies. \n- false: Favorite replies will not be displayed above other replies.',
          })
          .exactOptional(),
        includeCustomFooter: z
          .string()
          .meta({
            description:
              'Whether to include custom footer. Possible values are:  \n- true \n- false',
          })
          .exactOptional(),
        includeInGlobalAddressList: z
          .string()
          .meta({
            description:
              'Enables the group to be included in the Global Address List. For more information, see the help center. Possible values are:  \n- true: Group is included in the Global Address List. \n- false: Group is not included in the Global Address List.',
          })
          .exactOptional(),
        isArchived: z
          .string()
          .meta({
            description:
              'Allows the Group contents to be archived. Possible values are:  \n- true: Archive messages sent to the group. \n- false: Do not keep an archive of messages sent to this group. If false, previously archived messages remain in the archive.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('groupsSettings#groups')
          .meta({ description: 'The type of the resource. It is always groupsSettings#groups.' })
          .exactOptional(),
        maxMessageBytes: z
          .int32()
          .meta({ description: 'Deprecated. The maximum size of a message is 25Mb.' })
          .exactOptional(),
        membersCanPostAsTheGroup: z
          .string()
          .meta({
            description:
              "Enables members to post messages as the group. Possible values are:  \n- true: Group member can post messages using the group's email address instead of their own email address. Message appear to originate from the group itself. Note: When true, any message moderation settings on individual users or new members do not apply to posts made on behalf of the group. \n- false: Members can not post in behalf of the group's email address.",
          })
          .exactOptional(),
        messageDisplayFont: z
          .string()
          .meta({
            description:
              'Deprecated. The default message display font always has a value of "DEFAULT_FONT".',
          })
          .exactOptional(),
        messageModerationLevel: z
          .string()
          .meta({
            description:
              "Moderation level of incoming messages. Possible values are:  \n- MODERATE_ALL_MESSAGES: All messages are sent to the group owner's email address for approval. If approved, the message is sent to the group. \n- MODERATE_NON_MEMBERS: All messages from non group members are sent to the group owner's email address for approval. If approved, the message is sent to the group. \n- MODERATE_NEW_MEMBERS: All messages from new members are sent to the group owner's email address for approval. If approved, the message is sent to the group. \n- MODERATE_NONE: No moderator approval is required. Messages are delivered directly to the group. Note: When the whoCanPostMessage is set to ANYONE_CAN_POST, we recommend the messageModerationLevel be set to MODERATE_NON_MEMBERS to protect the group from possible spam.\nWhen memberCanPostAsTheGroup is true, any message moderation settings on individual users or new members will not apply to posts made on behalf of the group.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the group, which has a maximum size of 75 characters.' })
          .exactOptional(),
        primaryLanguage: z
          .string()
          .meta({
            description:
              "The primary language for group. For a group's primary language use the language tags from the G Suite languages found at G Suite Email Settings API Email Language Tags.",
          })
          .exactOptional(),
        replyTo: z
          .string()
          .meta({
            description:
              "Specifies who receives the default reply. Possible values are:  \n- REPLY_TO_CUSTOM: For replies to messages, use the group's custom email address.\nWhen the group's ReplyTo property is set to REPLY_TO_CUSTOM, the customReplyTo property holds the custom email address used when replying to a message. If the group's ReplyTo property is set to REPLY_TO_CUSTOM, the customReplyTo property must have a value. Otherwise an error is returned.\n \n- REPLY_TO_SENDER: The reply sent to author of message. \n- REPLY_TO_LIST: This reply message is sent to the group. \n- REPLY_TO_OWNER: The reply is sent to the owner(s) of the group. This does not include the group's managers. \n- REPLY_TO_IGNORE: Group users individually decide where the message reply is sent. \n- REPLY_TO_MANAGERS: This reply message is sent to the group's managers, which includes all managers and the group owner.",
          })
          .exactOptional(),
        sendMessageDenyNotification: z
          .string()
          .meta({
            description:
              "Allows a member to be notified if the member's message to the group is denied by the group owner. Possible values are:  \n- true: When a message is rejected, send the deny message notification to the message author.\nThe defaultMessageDenyNotificationText property is dependent on the sendMessageDenyNotification property being true.\n \n- false: When a message is rejected, no notification is sent.",
          })
          .exactOptional(),
        showInGroupDirectory: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanDiscoverGroup setting. Allows the group to be visible in the Groups Directory. Possible values are:  \n- true: All groups in the account are listed in the Groups directory. \n- false: All groups in the account are not listed in the directory.',
          })
          .exactOptional(),
        spamModerationLevel: z
          .string()
          .meta({
            description:
              'Specifies moderation levels for messages detected as spam. Possible values are:  \n- ALLOW: Post the message to the group. \n- MODERATE: Send the message to the moderation queue. This is the default. \n- SILENTLY_MODERATE: Send the message to the moderation queue, but do not send notification to moderators. \n- REJECT: Immediately reject the message.',
          })
          .exactOptional(),
        whoCanAdd: z
          .string()
          .meta({
            description:
              "Deprecated. This is merged into the new whoCanModerateMembers setting. Permissions to add members. Possible values are:  \n- ALL_MEMBERS_CAN_ADD: Managers and members can directly add new members. \n- ALL_MANAGERS_CAN_ADD: Only managers can directly add new members. this includes the group's owner. \n- ALL_OWNERS_CAN_ADD: Only owners can directly add new members. \n- NONE_CAN_ADD: No one can directly add new members.",
          })
          .exactOptional(),
        whoCanAddReferences: z
          .string()
          .meta({
            description:
              'Deprecated. This functionality is no longer supported in the Google Groups UI. The value is always "NONE".',
          })
          .exactOptional(),
        whoCanApproveMembers: z
          .string()
          .meta({
            description:
              'Specifies who can approve members who ask to join groups. This permission will be deprecated once it is merged into the new whoCanModerateMembers setting. Possible values are:  \n- ALL_MEMBERS_CAN_APPROVE \n- ALL_MANAGERS_CAN_APPROVE \n- ALL_OWNERS_CAN_APPROVE \n- NONE_CAN_APPROVE',
          })
          .exactOptional(),
        whoCanApproveMessages: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can approve pending messages in the moderation queue. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanAssignTopics: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to assign topics in a forum to another user. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanAssistContent: z
          .string()
          .meta({
            description:
              'Specifies who can moderate metadata. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanBanUsers: z
          .string()
          .meta({
            description:
              'Specifies who can deny membership to users. This permission will be deprecated once it is merged into the new whoCanModerateMembers setting. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanContactOwner: z
          .string()
          .meta({
            description:
              'Permission to contact owner of the group via web UI. Possible values are:  \n- ALL_IN_DOMAIN_CAN_CONTACT \n- ALL_MANAGERS_CAN_CONTACT \n- ALL_MEMBERS_CAN_CONTACT \n- ANYONE_CAN_CONTACT \n- ALL_OWNERS_CAN_CONTACT',
          })
          .exactOptional(),
        whoCanDeleteAnyPost: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can delete replies to topics. (Authors can always delete their own posts). Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanDeleteTopics: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can delete topics. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanDiscoverGroup: z
          .string()
          .meta({
            description:
              'Specifies the set of users for whom this group is discoverable. Possible values are:  \n- ANYONE_CAN_DISCOVER \n- ALL_IN_DOMAIN_CAN_DISCOVER \n- ALL_MEMBERS_CAN_DISCOVER',
          })
          .exactOptional(),
        whoCanEnterFreeFormTags: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to enter free form tags for topics in a forum. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanHideAbuse: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can hide posts by reporting them as abuse. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanInvite: z
          .string()
          .meta({
            description:
              "Deprecated. This is merged into the new whoCanModerateMembers setting. Permissions to invite new members. Possible values are:  \n- ALL_MEMBERS_CAN_INVITE: Managers and members can invite a new member candidate. \n- ALL_MANAGERS_CAN_INVITE: Only managers can invite a new member. This includes the group's owner. \n- ALL_OWNERS_CAN_INVITE: Only owners can invite a new member. \n- NONE_CAN_INVITE: No one can invite a new member candidate.",
          })
          .exactOptional(),
        whoCanJoin: z
          .string()
          .meta({
            description:
              "Permission to join group. Possible values are:  \n- ANYONE_CAN_JOIN: Anyone in the account domain can join. This includes accounts with multiple domains. \n- ALL_IN_DOMAIN_CAN_JOIN: Any Internet user who is outside your domain can access your Google Groups service and view the list of groups in your Groups directory. Warning: Group owners can add external addresses, outside of the domain to their groups. They can also allow people outside your domain to join their groups. If you later disable this option, any external addresses already added to users' groups remain in those groups. \n- INVITED_CAN_JOIN: Candidates for membership can be invited to join.  \n- CAN_REQUEST_TO_JOIN: Non members can request an invitation to join.",
          })
          .exactOptional(),
        whoCanLeaveGroup: z
          .string()
          .meta({
            description:
              'Permission to leave the group. Possible values are:  \n- ALL_MANAGERS_CAN_LEAVE \n- ALL_MEMBERS_CAN_LEAVE \n- NONE_CAN_LEAVE',
          })
          .exactOptional(),
        whoCanLockTopics: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can prevent users from posting replies to topics. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanMakeTopicsSticky: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can make topics appear at the top of the topic list. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanMarkDuplicate: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to mark a topic as a duplicate of another topic. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanMarkFavoriteReplyOnAnyTopic: z
          .string()
          .meta({
            description:
              "Deprecated. This is merged into the new whoCanAssistContent setting. Permission to mark any other user's post as a favorite reply. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE",
          })
          .exactOptional(),
        whoCanMarkFavoriteReplyOnOwnTopic: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to mark a post for a topic they started as a favorite reply. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanMarkNoResponseNeeded: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to mark a topic as not needing a response. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanModerateContent: z
          .string()
          .meta({
            description:
              'Specifies who can moderate content. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanModerateMembers: z
          .string()
          .meta({
            description:
              'Specifies who can manage members. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanModifyMembers: z
          .string()
          .meta({
            description:
              "Deprecated. This is merged into the new whoCanModerateMembers setting. Specifies who can change group members' roles. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE",
          })
          .exactOptional(),
        whoCanModifyTagsAndCategories: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to change tags and categories. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanMoveTopicsIn: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can move topics into the group or forum. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanMoveTopicsOut: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can move topics out of the group or forum. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanPostAnnouncements: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanModerateContent setting. Specifies who can post announcements, a special topic type. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanPostMessage: z
          .string()
          .meta({
            description:
              'Permissions to post messages. Possible values are:  \n- NONE_CAN_POST: The group is disabled and archived. No one can post a message to this group.  \n- When archiveOnly is false, updating whoCanPostMessage to NONE_CAN_POST, results in an error. \n- If archiveOnly is reverted from true to false, whoCanPostMessages is set to ALL_MANAGERS_CAN_POST.  \n- ALL_MANAGERS_CAN_POST: Managers, including group owners, can post messages. \n- ALL_MEMBERS_CAN_POST: Any group member can post a message. \n- ALL_OWNERS_CAN_POST: Only group owners can post a message. \n- ALL_IN_DOMAIN_CAN_POST: Anyone in the account can post a message.  \n- ANYONE_CAN_POST: Any Internet user who outside your account can access your Google Groups service and post a message. Note: When whoCanPostMessage is set to ANYONE_CAN_POST, we recommend the messageModerationLevel be set to MODERATE_NON_MEMBERS to protect the group from possible spam.',
          })
          .exactOptional(),
        whoCanTakeTopics: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to take topics in a forum. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanUnassignTopic: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to unassign any topic in a forum. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanUnmarkFavoriteReplyOnAnyTopic: z
          .string()
          .meta({
            description:
              'Deprecated. This is merged into the new whoCanAssistContent setting. Permission to unmark any post from a favorite reply. Possible values are:  \n- ALL_MEMBERS \n- OWNERS_AND_MANAGERS \n- MANAGERS_ONLY \n- OWNERS_ONLY \n- NONE',
          })
          .exactOptional(),
        whoCanViewGroup: z
          .string()
          .meta({
            description:
              "Permissions to view group messages. Possible values are:  \n- ANYONE_CAN_VIEW: Any Internet user can view the group's messages.  \n- ALL_IN_DOMAIN_CAN_VIEW: Anyone in your account can view this group's messages. \n- ALL_MEMBERS_CAN_VIEW: All group members can view the group's messages. \n- ALL_MANAGERS_CAN_VIEW: Any group manager can view this group's messages.",
          })
          .exactOptional(),
        whoCanViewMembership: z
          .string()
          .meta({
            description:
              'Permissions to view membership. Possible values are:  \n- ALL_IN_DOMAIN_CAN_VIEW: Anyone in the account can view the group members list.\nIf a group already has external members, those members can still send email to this group.\n \n- ALL_MEMBERS_CAN_VIEW: The group members can view the group members list. \n- ALL_MANAGERS_CAN_VIEW: The group managers can view group members list.',
          })
          .exactOptional(),
      }),
    )
    .output(GroupsSchema),
}
