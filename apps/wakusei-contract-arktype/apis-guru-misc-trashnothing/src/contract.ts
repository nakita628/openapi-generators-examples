import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AlertSchema,
  ConversationSchema,
  CurrentUserSchema,
  FeedbackSchema,
  GroupNoticeSchema,
  GroupSchema,
  MessageSchema,
  PhotoResultSchema,
  PostSchema,
  PostSearchResultSchema,
  StorySchema,
  UserSchema,
} from './components'

export const contract = {
  getConversations: oc
    .route({
      method: 'GET',
      path: '/conversations',
      tags: ['messages'],
      summary: 'List conversations',
      successDescription: 'The conversations and paging data.',
    })
    .input(
      type({
        'category?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 30'),
        'num_messages?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 30'),
        'include_num_unread?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'conversations?': type(ConversationSchema).array(),
        'num_unread?': type('number.integer').describe(
          'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
        ),
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    ),
  putConversationsArchiveAll: oc.route({
    method: 'PUT',
    path: '/conversations/archive-all',
    tags: ['messages'],
    summary: 'Archive all conversations',
    successDescription: 'Conversations archived.',
  }),
  putConversationsMarkAllRead: oc.route({
    method: 'PUT',
    path: '/conversations/mark-all-read',
    tags: ['messages'],
    summary: 'Mark all conversations as read',
    successDescription: 'Conversations marked as read.',
  }),
  getConversationsSearch: oc
    .route({
      method: 'GET',
      path: '/conversations/search',
      tags: ['messages'],
      summary: 'Search conversations',
      description: 'Searches all conversations except blocked conversations.',
      successDescription: 'The conversations and paging data.',
    })
    .input(
      type({
        search: type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 30'),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'conversations?': type(ConversationSchema).array(),
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'search?': 'string',
      }),
    ),
  deleteConversationsConversationId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{conversation_id}',
      tags: ['messages'],
      summary: 'Delete conversation',
      successDescription: 'Conversation deleted.',
    })
    .input(type({ conversation_id: type('string'), message_id: type('string') })),
  putConversationsConversationIdArchive: oc
    .route({
      method: 'PUT',
      path: '/conversations/{conversation_id}/archive',
      tags: ['messages'],
      summary: 'Archive conversation',
      successDescription: 'Conversation archived.',
    })
    .input(type({ conversation_id: type('string') })),
  putConversationsConversationIdBlock: oc
    .route({
      method: 'PUT',
      path: '/conversations/{conversation_id}/block',
      tags: ['messages'],
      summary: 'Block conversation',
      successDescription: 'Conversation blocked.',
    })
    .input(type({ conversation_id: type('string') })),
  putConversationsConversationIdMarkRead: oc
    .route({
      method: 'PUT',
      path: '/conversations/{conversation_id}/mark-read',
      tags: ['messages'],
      summary: 'Mark conversation as read',
      successDescription: 'Conversation marked as read.',
    })
    .input(type({ conversation_id: type('string') })),
  getConversationsConversationIdMessages: oc
    .route({
      method: 'GET',
      path: '/conversations/{conversation_id}/messages',
      tags: ['messages'],
      summary: 'List conversation messages',
      successDescription:
        'The messages and page data.  The conversation data is optional and is only returned if the include_conversation parameter is set.\n',
    })
    .input(
      type({
        conversation_id: type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 30'),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'include_conversation?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'conversation?': ConversationSchema,
        'messages?': type(MessageSchema).array(),
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    ),
  postConversationsConversationIdReply: oc
    .route({
      method: 'POST',
      path: '/conversations/{conversation_id}/reply',
      tags: ['messages'],
      summary: 'Reply to conversation',
      successDescription: 'The new message sent to the conversation.',
    })
    .input(type({ conversation_id: type('string') }))
    .output(MessageSchema),
  postConversationsConversationIdReport: oc
    .route({
      method: 'POST',
      path: '/conversations/{conversation_id}/report',
      tags: ['messages'],
      summary: 'Report conversation',
      successDescription: 'Conversation reported.',
    })
    .input(type({ conversation_id: type('string') })),
  putConversationsConversationIdUnarchive: oc
    .route({
      method: 'PUT',
      path: '/conversations/{conversation_id}/unarchive',
      tags: ['messages'],
      summary: 'Unarchive conversation',
      successDescription: 'Conversation unarchived.',
    })
    .input(type({ conversation_id: type('string') })),
  putConversationsConversationIdUnblock: oc
    .route({
      method: 'PUT',
      path: '/conversations/{conversation_id}/unblock',
      tags: ['messages'],
      summary: 'Unblock conversation',
      successDescription: 'Conversation unblocked.',
    })
    .input(type({ conversation_id: type('string') })),
  postFeedback: oc.route({
    method: 'POST',
    path: '/feedback',
    tags: ['misc'],
    summary: 'Send feedback',
    description: 'Allows users to send feedback about the trashnothing.com site or apps.',
    successDescription: 'The feedback has been sent.',
  }),
  getGroups: oc
    .route({
      method: 'GET',
      path: '/groups',
      tags: ['groups'],
      summary: 'Search groups',
      successDescription: 'The groups and paging data.',
    })
    .input(
      type({
        'name?': type('string'),
        'latitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'longitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'distance?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 150'),
        'country?': type('string'),
        'region?': type('string'),
        'postal_code?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(
      type({
        'end_index?': type('number.integer').describe(
          'The index of the last group being returned (an integer between start_index and num_groups).',
        ),
        'groups?': type(GroupSchema).array(),
        'num_groups?': type('number.integer').describe('The total number of groups available.'),
        'num_pages?': type('number.integer').describe('The total number of pages available.'),
        'page?': type('number.integer').describe('The page number of the groups being returned.'),
        'per_page?': type('number.integer').describe(
          'The number of groups being returned per page.',
        ),
        'start_index?': type('number.integer').describe(
          'The index of the first group being returned (an integer between 1 and num_groups).',
        ),
      }),
    ),
  getGroupsMultiple: oc
    .route({
      method: 'GET',
      path: '/groups/multiple',
      tags: ['groups'],
      summary: 'Retrieve multiple groups',
      successDescription: 'The groups.',
    })
    .input(type({ group_ids: type('string') }))
    .output(type(GroupSchema).array()),
  postGroupsSubscribe: oc
    .route({
      method: 'POST',
      path: '/groups/subscribe',
      tags: ['groups'],
      summary: 'Join groups',
      description:
        "Request membership to one or more groups. <br /><br /> NOTE: Any group with a has_questions field set to true will also require answers to the groups' new member questionnaire to be submitted.  Groups waiting for answers will have their membership field set to 'pending-questions'.  And the questionnaire that needs to be answered can be found in the membership.questionnaire field of the group after a subscribe request is made to that group.\n",
      successDescription: 'The groups with updated membership data.',
    })
    .output(
      type({
        'groups?': type(GroupSchema)
          .array()
          .describe(
            "Updated data about the groups and the current users' membership to each group.",
          ),
        'over_group_limit?': type('boolean').describe(
          "When this is true, it means that some of the membership requests weren't processed in order to keep the user from going over the 12 group limit (the membership field of the groups can be used to determine which requests were processed).\n",
        ),
      }),
    ),
  getGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/groups/{group_id}',
      tags: ['groups'],
      summary: 'Retrieve a group',
      successDescription: 'The group.',
    })
    .input(type({ group_id: type('string') }))
    .output(GroupSchema),
  postGroupsGroupIdAnswers: oc
    .route({
      method: 'POST',
      path: '/groups/{group_id}/answers',
      tags: ['groups'],
      summary: 'Submit group answers',
      description:
        'Submits answers to a groups\' membership questionnaire. <br /><br /> The request body should be a JSON object mapping each question from the group membership.questionnaire.questions field to an answer (eg. {"Where do you live?": "New York City"} ). All questions are required so no null or empty string answers are allowed.\n',
      successDescription: 'The updated group.',
    })
    .input(type({ group_id: type('string') }))
    .output(GroupSchema),
  postGroupsGroupIdContact: oc
    .route({
      method: 'POST',
      path: '/groups/{group_id}/contact',
      tags: ['groups'],
      summary: 'Contact group moderators',
      successDescription: 'Message was sent to moderators.',
    })
    .input(type({ group_id: type('string') })),
  postGroupsGroupIdUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/groups/{group_id}/unsubscribe',
      tags: ['groups'],
      summary: 'Leave a group',
      successDescription: "Updated data about the group and the current users' membership.",
    })
    .input(type({ group_id: type('string') }))
    .output(GroupSchema),
  postPhotos: oc
    .route({
      method: 'POST',
      path: '/photos',
      tags: ['photos'],
      summary: 'Create a photo',
      successDescription: 'Photo created.',
    })
    .output(PhotoResultSchema),
  getPhotosMultiple: oc
    .route({
      method: 'GET',
      path: '/photos/multiple',
      tags: ['photos'],
      summary: 'Retrieve multiple photos',
      successDescription: 'The photos.',
    })
    .input(
      type({
        photo_ids: type('string'),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type(PhotoResultSchema).array()),
  deletePhotosPhotoId: oc
    .route({
      method: 'DELETE',
      path: '/photos/{photo_id}',
      tags: ['photos'],
      summary: 'Delete a photo',
      successDescription: 'Photo deleted.',
    })
    .input(type({ photo_id: type('string') })),
  postPhotosPhotoIdRotate: oc
    .route({
      method: 'POST',
      path: '/photos/{photo_id}/rotate',
      tags: ['photos'],
      summary: 'Rotate a photo',
      successDescription: 'Photo rotated.',
    })
    .input(
      type({
        photo_id: type('string'),
        degrees: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(PhotoResultSchema),
  getPosts: oc
    .route({
      method: 'GET',
      path: '/posts',
      tags: ['posts'],
      summary: 'List posts',
      description:
        "NOTE: When paging through the posts returned by this endpoint, there will be at most 1,000 posts that can be returned (eg. 50 pages worth of posts with the default per_page value of 20).  In areas where there are more than 1,000 posts, clients can use more specific query parameters to adjust which posts are returned.\nNOTE: Passing the latitude, longitude and radius parameters filters all posts by their location and so these parameters will temporarily override the current users' location preferences. When latitude, longitude and radius are not specified, public posts will be filtered by the current users' location preferences.\n",
      successDescription: 'The posts and paging data.',
    })
    .input(
      type({
        'sort_by?': type('string'),
        types: type('string'),
        sources: type('string'),
        'group_ids?': type('string'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'latitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'longitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 257500'),
        'date_min?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_max?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'outcomes?': type('string'),
        'user_state?': type('string'),
        'include_reposts?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1'),
      }),
    )
    .output(
      type({
        'end_index?': type('number.integer').describe(
          'The index of the last post being returned (an integer between start_index and num_posts).',
        ),
        'group_ids?': type('string[]').describe(
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        ),
        'last_listings_view?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
        ),
        'num_pages?': type('number.integer').describe('The total number of pages available.'),
        'num_posts?': type('number.integer').describe('The total number of posts available.'),
        'page?': type('number.integer').describe('The page number of the posts being returned.'),
        'per_page?': type('number.integer').describe(
          'The number of posts being returned per page.',
        ),
        'posts?': type(PostSchema).array(),
        'start_index?': type('number.integer').describe(
          'The index of the first post being returned (an integer between 1 and num_posts).',
        ),
      }),
    ),
  postPosts: oc
    .route({
      method: 'POST',
      path: '/posts',
      tags: ['posts'],
      summary: 'Submit a post',
      description: 'Submits a new post.\n',
      successDescription: 'Post submission result.',
    })
    .output(
      type({
        'identifier?': type('string').describe(
          'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
        ),
        'message?': type('string').describe(
          'Contains text describing the reason a post  was not successful.  Is null on success.\n',
        ),
        'preference_key?': type('string').describe(
          "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
        ),
        'result?': type('string').describe(
          "One of: success, error, warning. <br /><br /> A success result indicates that the post  was submitted successfully. Note that posts may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post  to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post  from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
        ),
        'session?': type({ '[string]': 'string' }).describe(
          "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
        ),
      }),
    ),
  getPostsAll: oc
    .route({
      method: 'GET',
      path: '/posts/all',
      tags: ['posts'],
      summary: 'List all posts',
      description:
        'This endpoint provides an easy way to get a feed of all the publicly published posts on trash nothing. It provides access to all publicly published offer and wanted posts from the last 30 days. The posts are sorted by date (newest first). <br /><br /> There are fewer options for filtering, sorting and searching posts with this endpoint but there is no 1,000 post limit and posts that are crossposted to multiple groups are not merged together in the response.  In most cases, crossposted posts are easy to detect because they have the same user_id, title and content.\n',
      successDescription: 'The posts.',
    })
    .input(
      type({
        types: type('string'),
        date_min: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        date_max: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type({ 'posts?': type(PostSchema).array() })),
  getPostsAllChanges: oc
    .route({
      method: 'GET',
      path: '/posts/all/changes',
      tags: ['posts'],
      summary: 'List all post changes',
      description:
        'This endpoint provides an easy way to get a feed of all the changes that have been made to publicly published posts on trash nothing.  Similar to the /posts/all endpoint, only data from the last 30 days is available and the changes are sorted by date (newest first).  Every change includes the date of the change, the post_id of the post that was changed and the type of change. <br /><br /> The different types of changes that are returned are listed below. <br /><br /> - deleted<br /> - undeleted<br /> - satisfied<br /> - promised<br /> - unpromised<br /> - withdrawn<br /> - edited<br /> <br /> For edited changes, clients can use the retrieve post API endpoint to get the edits that have been made to the post.\n',
      successDescription: 'The changes.',
    })
    .input(
      type({
        date_min: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        date_max: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(
      type({
        'changes?': type(
          type({
            'date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The UTC date and time when the post was changed.'),
            'post_id?': 'string',
            'type?': type('string').describe(
              'The type of change.  One of: deleted, undeleted, satisfied, promised, unpromised, withdrawn, edited, expired\n',
            ),
          }),
        ).array(),
      }),
    ),
  getPostsMultiple: oc
    .route({
      method: 'GET',
      path: '/posts/multiple',
      tags: ['posts'],
      summary: 'Retrieve multiple posts',
      successDescription: 'The posts.',
    })
    .input(type({ post_ids: type('string') }))
    .output(
      type({
        'forbidden?': type('string[]').describe(
          'The IDs of posts that are forbidden for the current user.',
        ),
        'not_found?': type('string[]').describe(
          "The IDs of posts that weren't found (may have been deleted or never existed).",
        ),
        'posts?': type(PostSchema).array(),
      }),
    ),
  getPostsSearch: oc
    .route({
      method: 'GET',
      path: '/posts/search',
      tags: ['posts'],
      summary: 'Search posts',
      description:
        'Searching posts takes the same arguments as listing posts except for the addition of the search and sort_by parameters.\nNOTE: When paging through the posts returned by this endpoint, there will be at most 1,000 posts that can be returned (eg. 50 pages worth of posts with the default per_page value of 20).  In areas where there are more than 1,000 posts, clients can use more specific query parameters to adjust which posts are returned.\n',
      successDescription: 'The posts and paging data.',
    })
    .input(
      type({
        search: type('string'),
        'sort_by?': type('string'),
        types: type('string'),
        sources: type('string'),
        'group_ids?': type('string'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'latitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'longitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 257500'),
        'date_min?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_max?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'outcomes?': type('string'),
        'user_state?': type('string'),
        'include_reposts?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1'),
      }),
    )
    .output(
      type({
        'end_index?': type('number.integer').describe(
          'The index of the last post being returned (an integer between start_index and num_posts).',
        ),
        'group_ids?': type('string[]').describe(
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        ),
        'num_pages?': type('number.integer').describe('The total number of pages available.'),
        'num_posts?': type('number.integer').describe('The total number of posts available.'),
        'page?': type('number.integer').describe('The page number of the posts being returned.'),
        'per_page?': type('number.integer').describe(
          'The number of posts being returned per page.',
        ),
        'posts?': type(PostSearchResultSchema).array(),
        'start_index?': type('number.integer').describe(
          'The index of the first post being returned (an integer between 1 and num_posts).',
        ),
      }),
    ),
  getPostsPostId: oc
    .route({
      method: 'GET',
      path: '/posts/{post_id}',
      tags: ['posts'],
      summary: 'Retrieve a post',
      successDescription: 'The post.',
    })
    .input(type({ post_id: type('string') }))
    .output(PostSchema),
  putPostsPostId: oc
    .route({
      method: 'PUT',
      path: '/posts/{post_id}',
      tags: ['posts'],
      summary: 'Update a post',
      description:
        'Users can update posts to fix mistakes with their post, add photos, or add more details about the items. Updates should not be used to say that items in a post have been taken or received since the post satisfy endpoint is designed to do that.\n',
      successDescription: 'Post update result.',
    })
    .input(type({ post_id: type('string') }))
    .output(
      type({
        'identifier?': type('string').describe(
          'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
        ),
        'message?': type('string').describe(
          'Contains text describing the reason a post update was not successful.  Is null on success.\n',
        ),
        'preference_key?': type('string').describe(
          "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
        ),
        'result?': type('string').describe(
          "One of: success, error, warning. <br /><br /> A success result indicates that the post update was submitted successfully. Note that post updates may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post update to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post update from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
        ),
        'session?': type({ '[string]': 'string' }).describe(
          "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
        ),
      }),
    ),
  deletePostsPostId: oc
    .route({
      method: 'DELETE',
      path: '/posts/{post_id}',
      tags: ['posts'],
      summary: 'Delete a post',
      description:
        "Users can delete posts they have made that have been satisfied or withdrawn or that have expired. Deleting posts isn't intended to be a normal part of the posting process since it makes reposting and viewing old posts harder.\n",
      successDescription: 'Post deleted.',
    })
    .input(type({ post_id: type('string') })),
  putPostsPostIdBookmark: oc
    .route({
      method: 'PUT',
      path: '/posts/{post_id}/bookmark',
      tags: ['posts'],
      summary: 'Bookmark a post',
      successDescription: 'The post has been bookmarked.',
    })
    .input(type({ post_id: type('string') })),
  deletePostsPostIdBookmark: oc
    .route({
      method: 'DELETE',
      path: '/posts/{post_id}/bookmark',
      tags: ['posts'],
      summary: 'Delete a post bookmark',
      successDescription: 'Bookmark deleted.',
    })
    .input(type({ post_id: type('string') })),
  getPostsPostIdDisplay: oc
    .route({
      method: 'GET',
      path: '/posts/{post_id}/display',
      tags: ['posts'],
      summary: 'Retrieve post display data',
      description:
        'Retrieve a post and other data related to the post that is useful for displaying the post such as data about the user who posted the post and the groups the post was posted on.\n',
      successDescription: 'The post and related data.',
    })
    .input(type({ post_id: type('string') }))
    .output(
      type({
        'author?': UserSchema,
        'author_offer_count?': type('number.integer').describe(
          'Count of offer posts made by the post author in the last 90 days.',
        ),
        'author_posts?': type(PostSchema)
          .array()
          .describe(
            'Other active posts from the post author in the last 90 days. A maximum of 30 posts will be returned.\n',
          ),
        'author_wanted_count?': type('number.integer').describe(
          'Count of wanted posts made by the post author in the last 90 days.',
        ),
        'bookmarked?': type('boolean').describe(
          "Whether or not the current user has bookmarked this post.  Will be null for api key requests and for the current users' posts.",
        ),
        'feedback?': type(FeedbackSchema)
          .array()
          .describe('Feedback the current user has left on the post author.'),
        'groups?': type(GroupSchema).array().describe('The groups the post is published on.'),
        'post?': PostSchema,
        'replied?': type('boolean').describe(
          "Whether or not the current user has replied to this post.  Will be null for api key requests and for the current users' posts.",
        ),
        'user_can_reply?': type('boolean').describe(
          'Whether or not the current user (if any) can reply to this post. Unverified users cannot reply to posts until they verify their account.\n',
        ),
        'viewed?': type('boolean').describe(
          "Whether or not the current user has previously viewed this post.  Will be null for api key requests and for the current users' posts.",
        ),
      }),
    ),
  putPostsPostIdPromise: oc
    .route({
      method: 'PUT',
      path: '/posts/{post_id}/promise',
      tags: ['posts'],
      summary: 'Promise an offer post',
      description:
        'Mark an offer by the current user as promised to someone. This helps people viewing the post know that the items being offered may soon be given away as long as the person who was promised the items picks them up.\n',
      successDescription: 'The updated post.',
    })
    .input(type({ post_id: type('string') }))
    .output(PostSchema),
  postPostsPostIdReply: oc
    .route({
      method: 'POST',
      path: '/posts/{post_id}/reply',
      tags: ['posts'],
      summary: 'Reply to a post',
      description: 'Send a reply to a post from the current user to the post author.',
      successDescription: 'The reply has been sent.',
    })
    .input(type({ post_id: type('string') })),
  postPostsPostIdReport: oc
    .route({
      method: 'POST',
      path: '/posts/{post_id}/report',
      tags: ['posts'],
      summary: 'Report a post',
      description: 'Reports a post to be reviewed by the moderators.',
      successDescription: 'The post has been reported.',
    })
    .input(type({ post_id: type('string') })),
  putPostsPostIdSatisfy: oc
    .route({
      method: 'PUT',
      path: '/posts/{post_id}/satisfy',
      tags: ['posts'],
      summary: 'Satisfy a post',
      description:
        'Mark an offer or wanted post by the current user as satisfied (eg. an offer has been taken or a wanted has been received).',
      successDescription: 'The updated post.',
    })
    .input(type({ post_id: type('string') }))
    .output(PostSchema),
  postPostsPostIdShare: oc
    .route({
      method: 'POST',
      path: '/posts/{post_id}/share',
      tags: ['posts'],
      summary: 'Share a post',
      description:
        'Forwards a copy of the post to the current user so that they can forward it to friends.',
      successDescription: 'Post shared.',
    })
    .input(type({ post_id: type('string') })),
  putPostsPostIdUnpromise: oc
    .route({
      method: 'PUT',
      path: '/posts/{post_id}/unpromise',
      tags: ['posts'],
      summary: 'Unpromise an offer post',
      description: 'Mark an offer by the current user as unpromised.',
      successDescription: 'The updated post.',
    })
    .input(type({ post_id: type('string') }))
    .output(PostSchema),
  putPostsPostIdWithdraw: oc
    .route({
      method: 'PUT',
      path: '/posts/{post_id}/withdraw',
      tags: ['posts'],
      summary: 'Withdraw a post',
      description: 'Mark an offer or wanted post by the current user as withdrawn.',
      successDescription: 'The updated post.',
    })
    .input(type({ post_id: type('string') }))
    .output(PostSchema),
  getStories: oc
    .route({
      method: 'GET',
      path: '/stories',
      tags: ['stories'],
      summary: 'List stories',
      successDescription: 'The stories and paging data.',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'sort_by?': type('string'),
        'latitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'longitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type({ 'stories?': type(StorySchema).array() })),
  postStories: oc
    .route({
      method: 'POST',
      path: '/stories',
      tags: ['stories'],
      summary: 'Submit a story',
      successDescription: 'The new story.',
    })
    .output(StorySchema),
  getStoriesStoryId: oc
    .route({
      method: 'GET',
      path: '/stories/{story_id}',
      tags: ['stories'],
      summary: 'Retrieve a story',
      successDescription: 'The story.',
    })
    .input(
      type({
        story_id: type('string'),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(StorySchema),
  putStoriesStoryIdLike: oc
    .route({
      method: 'PUT',
      path: '/stories/{story_id}/like',
      tags: ['stories'],
      summary: 'Like a story',
      successDescription: 'The updated story.',
    })
    .input(
      type({
        story_id: type('string'),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(StorySchema),
  putStoriesStoryIdUnlike: oc
    .route({
      method: 'PUT',
      path: '/stories/{story_id}/unlike',
      tags: ['stories'],
      summary: 'Unlike a story',
      successDescription: 'The updated story.',
    })
    .input(
      type({
        story_id: type('string'),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(StorySchema),
  postStoriesStoryIdViewed: oc
    .route({
      method: 'POST',
      path: '/stories/{story_id}/viewed',
      tags: ['stories'],
      summary: 'Record story viewed',
      description:
        'Records every time a user views the full story (and not just a preview or snippet),',
      successDescription: 'Story view was recorded.',
    })
    .input(type({ story_id: type('string') })),
  getUsersMe: oc
    .route({
      method: 'GET',
      path: '/users/me',
      tags: ['users'],
      summary: 'Retrieve current user',
      successDescription: 'User data',
    })
    .output(CurrentUserSchema),
  putUsersMe: oc
    .route({
      method: 'PUT',
      path: '/users/me',
      tags: ['users'],
      summary: 'Update current user',
      description:
        'Update the current user.  All fields are optional so requests can update just one or multiple user properties at a time.\n',
      successDescription: 'The updated user data.',
    })
    .output(CurrentUserSchema),
  getUsersMeAlerts: oc
    .route({
      method: 'GET',
      path: '/users/me/alerts',
      tags: ['users'],
      summary: "List current users' email alerts",
      successDescription: 'The users alerts.',
    })
    .output(type(AlertSchema).array()),
  putUsersMeAlerts: oc
    .route({
      method: 'PUT',
      path: '/users/me/alerts',
      tags: ['users'],
      summary: 'Create an email alert',
      successDescription: 'The new alert.',
    })
    .output(AlertSchema),
  deleteUsersMeAlertsAlertId: oc
    .route({
      method: 'DELETE',
      path: '/users/me/alerts/{alert_id}',
      tags: ['users'],
      summary: 'Delete an email alert',
      successDescription: 'Alert deleted.',
    })
    .input(type({ alert_id: type('string') })),
  postUsersMeEmail: oc.route({
    method: 'POST',
    path: '/users/me/email',
    tags: ['users'],
    summary: 'Change email address',
    description:
      "Change the users' current email address.  A verification link will be emailed to the new email address to verify that the email account belongs to the user.  The email change will not take effect until the user clicks the link in the verification email.\n",
    successDescription: 'A verification email was sent to the new email address.',
  }),
  putUsersMeEmailNotBouncing: oc
    .route({
      method: 'PUT',
      path: '/users/me/email/not-bouncing',
      tags: ['users'],
      summary: "Set users' email address as not bouncing",
      description:
        "Resets an email address bouncing state to false.  The users' email address may be automatically marked as bouncing again if further emails sent to it are bounced.\n",
      successDescription: 'The updated user.',
    })
    .output(CurrentUserSchema),
  getUsersMeGroups: oc
    .route({
      method: 'GET',
      path: '/users/me/groups',
      tags: ['users'],
      summary: "List current users' groups",
      successDescription: 'The users groups.',
    })
    .input(type({ 'membership?': type('string') }))
    .output(type(GroupSchema).array()),
  putUsersMeLocation: oc
    .route({
      method: 'PUT',
      path: '/users/me/location',
      tags: ['users'],
      summary: 'Update location',
      description:
        "Update the current users' location. The location is used to determine which posts are shown to the user (both public posts and group posts).\n",
      successDescription: 'The user with the updated location.',
    })
    .output(CurrentUserSchema),
  getUsersMeNotices: oc
    .route({
      method: 'GET',
      path: '/users/me/notices',
      tags: ['users'],
      summary: "List current users' group notices",
      successDescription: 'The users group notices.',
    })
    .input(type({ 'group_ids?': type('string') }))
    .output(type(GroupNoticeSchema).array()),
  getUsersMePostLocations: oc
    .route({
      method: 'GET',
      path: '/users/me/post-locations',
      tags: ['users'],
      summary: "List current users' post locations",
      description: 'Only the most recent 3 post locations are returned.',
      successDescription: "The current users' post locations.",
    })
    .output(
      type(
        type({
          'latitude?': 'number',
          'longitude?': 'number',
          'name?': type('string').describe('The location name used when submitting new posts.'),
        }),
      ).array(),
    ),
  putUsersMePostLocations: oc
    .route({
      method: 'PUT',
      path: '/users/me/post-locations',
      tags: ['users'],
      summary: 'Save a post location for the current user',
      description:
        'Creates or updates a post location for the current user. Updates will happen when the name of the post location matches a previous post location.\n',
      successDescription: "The current users' post locations.",
    })
    .output(
      type(
        type({
          'latitude?': 'number',
          'longitude?': 'number',
          'name?': type('string').describe('The location name used when submitting new posts.'),
        }),
      ).array(),
    ),
  getUsersMePosts: oc
    .route({
      method: 'GET',
      path: '/users/me/posts',
      tags: ['users'],
      summary: "List current users' posts",
      description:
        'NOTE: In order to make it easier to see all a users&#39; posts, the current users&#39; location preferences are not applied when listing or searching posts from a single user.  If location based filtering of the posts is needed, the latitude, longitude and radius parameters may be used.\n',
      successDescription: 'The posts and paging data.',
    })
    .input(
      type({
        'sort_by?': type('string'),
        types: type('string'),
        sources: type('string'),
        'group_ids?': type('string'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'latitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'longitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 257500'),
        'date_min?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_max?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'outcomes?': type('string'),
        'user_state?': type('string'),
        'include_reposts?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1'),
      }),
    )
    .output(
      type({
        'end_index?': type('number.integer').describe(
          'The index of the last post being returned (an integer between start_index and num_posts).',
        ),
        'group_ids?': type('string[]').describe(
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        ),
        'last_listings_view?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
        ),
        'num_pages?': type('number.integer').describe('The total number of pages available.'),
        'num_posts?': type('number.integer').describe('The total number of posts available.'),
        'page?': type('number.integer').describe('The page number of the posts being returned.'),
        'per_page?': type('number.integer').describe(
          'The number of posts being returned per page.',
        ),
        'posts?': type(PostSchema).array(),
        'start_index?': type('number.integer').describe(
          'The index of the first post being returned (an integer between 1 and num_posts).',
        ),
      }),
    ),
  getUsersMePostsSearch: oc
    .route({
      method: 'GET',
      path: '/users/me/posts/search',
      tags: ['users'],
      summary: "Search current users' posts",
      description:
        'Searching posts takes the same arguments as listing posts except for the addition of the search and sort_by parameters.\n',
      successDescription: 'The posts and paging data.',
    })
    .input(
      type({
        search: type('string'),
        'sort_by?': type('string'),
        types: type('string'),
        sources: type('string'),
        'group_ids?': type('string'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'latitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'longitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 257500'),
        'date_min?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_max?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'outcomes?': type('string'),
        'user_state?': type('string'),
        'include_reposts?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1'),
      }),
    )
    .output(
      type({
        'end_index?': type('number.integer').describe(
          'The index of the last post being returned (an integer between start_index and num_posts).',
        ),
        'group_ids?': type('string[]').describe(
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        ),
        'num_pages?': type('number.integer').describe('The total number of pages available.'),
        'num_posts?': type('number.integer').describe('The total number of posts available.'),
        'page?': type('number.integer').describe('The page number of the posts being returned.'),
        'per_page?': type('number.integer').describe(
          'The number of posts being returned per page.',
        ),
        'posts?': type(PostSearchResultSchema).array(),
        'start_index?': type('number.integer').describe(
          'The index of the first post being returned (an integer between 1 and num_posts).',
        ),
      }),
    ),
  postUsersMeProfileImage: oc
    .route({
      method: 'POST',
      path: '/users/me/profile-image',
      tags: ['users'],
      summary: 'Set a profile image',
      description:
        'Profile images must be at least 90 pixels wide and tall.  And if the image used is not square it will be automatically cropped to be square.\n',
      successDescription: 'The updated user and the photo.',
    })
    .output(type({ 'photo?': PhotoResultSchema, 'user?': CurrentUserSchema })),
  getUsersMeProfileImages: oc
    .route({
      method: 'GET',
      path: '/users/me/profile-images',
      tags: ['users'],
      summary: "List current users' profile images",
      successDescription: 'The  users profile images.',
    })
    .output(
      type(
        type({
          'image?': type('string').describe('An image URL.'),
          'source?': type('string').describe(
            "The source of the image.  Currently one of: gravatar, facebook, google <br /><br /> NOTE: Additional sources may be added in the future (eg. 'trashnothing' when support for uploading custom profile images is added) so clients should take care to support arbitrary sources being returned.\n",
          ),
        }),
      ).array(),
    ),
  postUsersMeResendVerification: oc.route({
    method: 'POST',
    path: '/users/me/resend-verification',
    tags: ['users'],
    summary: 'Resend account verification email',
    successDescription: 'Verification email was resent.',
  }),
  postUsersMeResetPassword: oc.route({
    method: 'POST',
    path: '/users/me/reset-password',
    tags: ['users'],
    summary: 'Send password reset email',
    successDescription: 'Password reset email was sent.',
  }),
  postUsersReport: oc.route({
    method: 'POST',
    path: '/users/report',
    tags: ['users'],
    summary: 'Report a user',
    successDescription: 'The user was reported.',
  }),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}',
      tags: ['users'],
      summary: 'Retrieve a user',
      successDescription: 'User data',
    })
    .input(type({ user_id: type('string') }))
    .output(UserSchema),
  getUsersUserIdDisplay: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/display',
      tags: ['users'],
      summary: 'Retrieve user display info',
      description:
        'Retrieve a user and information related to the user (eg. recent posts) that is useful for displaying a more detailed view of the user.\n',
      successDescription: 'The user and related data.',
    })
    .input(type({ user_id: type('string') }))
    .output(
      type({
        'feedback?': type(FeedbackSchema)
          .array()
          .describe('Feedback the current user has left on the user.'),
        'offer_count?': type('number.integer').describe(
          'Count of offer posts made by the user in the last 90 days.',
        ),
        'posts?': type(PostSchema)
          .array()
          .describe(
            'Other active posts from the user in the last 90 days. A maximum of 30 posts will be returned.\n',
          ),
        'user?': UserSchema,
        'wanted_count?': type('number.integer').describe(
          'Count of wanted posts made by the user in the last 90 days.',
        ),
      }),
    ),
  postUsersUserIdFeedback: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/feedback',
      tags: ['users'],
      summary: 'Submit feedback on a user',
      description:
        'Allows the current user to submit feedback on a user.  The current user can only leave feedback on a user if the feedback allowed property on that user is set to true (see User definition for more details). And the system will only store the most recent feedback submission that the current user has submitted on a user. If the current user submits feedback multiple times, the newest feedback will overwrite the older feedback. This allows users to update their feedback as long as the feedback allowed property allows it.\n',
      successDescription: 'The updated user and feedback.',
    })
    .input(type({ user_id: type('string') }))
    .output(type({ 'feedback?': FeedbackSchema, 'user?': UserSchema })),
  deleteUsersUserIdFeedback: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/feedback',
      tags: ['users'],
      summary: 'Remove feedback on a user',
      description: 'Allows the current user to remove feedback that they left on a user.\n',
      successDescription: 'The updated user.',
    })
    .input(type({ user_id: type('string') }))
    .output(type({ 'user?': UserSchema })),
  getUsersUserIdPosts: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/posts',
      tags: ['users'],
      summary: 'List posts by a user',
      description:
        'NOTE: In order to make it easier to see all a users&#39; posts, the current users&#39; location preferences are not applied when listing or searching posts from a single user.  If location based filtering of the posts is needed, the latitude, longitude and radius parameters may be used.\n',
      successDescription: 'The posts and paging data.',
    })
    .input(
      type({
        user_id: type('string'),
        'sort_by?': type('string'),
        types: type('string'),
        sources: type('string'),
        'group_ids?': type('string'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'latitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'longitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 257500'),
        'date_min?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_max?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'outcomes?': type('string'),
        'include_reposts?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1'),
      }),
    )
    .output(
      type({
        'end_index?': type('number.integer').describe(
          'The index of the last post being returned (an integer between start_index and num_posts).',
        ),
        'group_ids?': type('string[]').describe(
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        ),
        'last_listings_view?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
        ),
        'num_pages?': type('number.integer').describe('The total number of pages available.'),
        'num_posts?': type('number.integer').describe('The total number of posts available.'),
        'page?': type('number.integer').describe('The page number of the posts being returned.'),
        'per_page?': type('number.integer').describe(
          'The number of posts being returned per page.',
        ),
        'posts?': type(PostSchema).array(),
        'start_index?': type('number.integer').describe(
          'The index of the first post being returned (an integer between 1 and num_posts).',
        ),
      }),
    ),
  getUsersUserIdPostsSearch: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/posts/search',
      tags: ['users'],
      summary: 'Search posts by a user',
      description:
        'Searching posts takes the same arguments as listing posts except for the addition of the search and sort_by parameters.\n',
      successDescription: 'The posts and paging data.',
    })
    .input(
      type({
        user_id: type('string'),
        search: type('string'),
        'sort_by?': type('string'),
        types: type('string'),
        sources: type('string'),
        'group_ids?': type('string'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'latitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'longitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 257500'),
        'date_min?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_max?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'outcomes?': type('string'),
        'include_reposts?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1'),
      }),
    )
    .output(
      type({
        'end_index?': type('number.integer').describe(
          'The index of the last post being returned (an integer between start_index and num_posts).',
        ),
        'group_ids?': type('string[]').describe(
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        ),
        'num_pages?': type('number.integer').describe('The total number of pages available.'),
        'num_posts?': type('number.integer').describe('The total number of posts available.'),
        'page?': type('number.integer').describe('The page number of the posts being returned.'),
        'per_page?': type('number.integer').describe(
          'The number of posts being returned per page.',
        ),
        'posts?': type(PostSearchResultSchema).array(),
        'start_index?': type('number.integer').describe(
          'The index of the first post being returned (an integer between 1 and num_posts).',
        ),
      }),
    ),
  getUsersUserIdProfileImage: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/profile-image',
      tags: ['users'],
      summary: "Retrieve a users' profile image",
      description:
        'This is designed to be used as the src attribute of an HTML &lt;img&gt; tag to show the profile image of the given user.\n',
    })
    .input(type({ user_id: type('string'), 'default?': type('string') })),
}
