import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  FeedbackSchema,
  GroupSchema,
  PostSchema,
  PostSearchResultSchema,
  UserSchema,
} from '../components'

export const getPosts = os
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
    v.object({
      sort_by: v.optional(v.optional(v.string(), 'date')),
      types: v.string(),
      sources: v.string(),
      group_ids: v.optional(
        v.optional(v.string(), 'The group IDs of every group the current user is a member of.'),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      device_pixel_ratio: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      latitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      longitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      radius: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 257500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
          v.maxValue(257500),
        ),
      ),
      date_min: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_max: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      outcomes: v.optional(v.optional(v.string(), '')),
      user_state: v.optional(v.optional(v.string(), '')),
      include_reposts: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        end_index: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The index of the last post being returned (an integer between start_index and num_posts).',
          ),
        ),
        group_ids: v.pipe(
          v.array(v.string()),
          v.description(
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
          ),
        ),
        last_listings_view: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
          ),
        ),
        num_pages: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of pages available.'),
        ),
        num_posts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of posts available.'),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The page number of the posts being returned.'),
        ),
        per_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of posts being returned per page.'),
        ),
        posts: v.array(PostSchema),
        start_index: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The index of the first post being returned (an integer between 1 and num_posts).',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPosts = os
  .route({
    method: 'POST',
    path: '/posts',
    tags: ['posts'],
    summary: 'Submit a post',
    description: 'Submits a new post.\n',
    successDescription: 'Post submission result.',
  })
  .output(
    v.partial(
      v.object({
        identifier: v.pipe(
          v.string(),
          v.description(
            'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'Contains text describing the reason a post  was not successful.  Is null on success.\n',
          ),
        ),
        preference_key: v.pipe(
          v.string(),
          v.description(
            "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
          ),
        ),
        result: v.pipe(
          v.string(),
          v.description(
            "One of: success, error, warning. <br /><br /> A success result indicates that the post  was submitted successfully. Note that posts may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post  to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post  from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
          ),
        ),
        session: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostsAll = os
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
    v.object({
      types: v.string(),
      date_min: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      date_max: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      device_pixel_ratio: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ posts: v.array(PostSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostsAllChanges = os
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
    v.object({
      date_min: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      date_max: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        changes: v.array(
          v.partial(
            v.object({
              date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The UTC date and time when the post was changed.'),
              ),
              post_id: v.string(),
              type: v.pipe(
                v.string(),
                v.description(
                  'The type of change.  One of: deleted, undeleted, satisfied, promised, unpromised, withdrawn, edited, expired\n',
                ),
              ),
            }),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostsMultiple = os
  .route({
    method: 'GET',
    path: '/posts/multiple',
    tags: ['posts'],
    summary: 'Retrieve multiple posts',
    successDescription: 'The posts.',
  })
  .input(v.object({ post_ids: v.string() }))
  .output(
    v.partial(
      v.object({
        forbidden: v.pipe(
          v.array(v.string()),
          v.description('The IDs of posts that are forbidden for the current user.'),
        ),
        not_found: v.pipe(
          v.array(v.string()),
          v.description(
            "The IDs of posts that weren't found (may have been deleted or never existed).",
          ),
        ),
        posts: v.array(PostSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostsSearch = os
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
    v.object({
      search: v.string(),
      sort_by: v.optional(v.optional(v.string(), 'relevance')),
      types: v.string(),
      sources: v.string(),
      group_ids: v.optional(
        v.optional(v.string(), 'The group IDs of every group the current user is a member of.'),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      device_pixel_ratio: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      latitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      longitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      radius: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 257500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
          v.maxValue(257500),
        ),
      ),
      date_min: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_max: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      outcomes: v.optional(v.optional(v.string(), '')),
      user_state: v.optional(v.optional(v.string(), '')),
      include_reposts: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        end_index: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The index of the last post being returned (an integer between start_index and num_posts).',
          ),
        ),
        group_ids: v.pipe(
          v.array(v.string()),
          v.description(
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
          ),
        ),
        num_pages: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of pages available.'),
        ),
        num_posts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of posts available.'),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The page number of the posts being returned.'),
        ),
        per_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of posts being returned per page.'),
        ),
        posts: v.array(PostSearchResultSchema),
        start_index: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The index of the first post being returned (an integer between 1 and num_posts).',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostsPostId = os
  .route({
    method: 'GET',
    path: '/posts/{post_id}',
    tags: ['posts'],
    summary: 'Retrieve a post',
    successDescription: 'The post.',
  })
  .input(v.object({ post_id: v.string() }))
  .output(PostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPostsPostId = os
  .route({
    method: 'PUT',
    path: '/posts/{post_id}',
    tags: ['posts'],
    summary: 'Update a post',
    description:
      'Users can update posts to fix mistakes with their post, add photos, or add more details about the items. Updates should not be used to say that items in a post have been taken or received since the post satisfy endpoint is designed to do that.\n',
    successDescription: 'Post update result.',
  })
  .input(v.object({ post_id: v.string() }))
  .output(
    v.partial(
      v.object({
        identifier: v.pipe(
          v.string(),
          v.description(
            'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'Contains text describing the reason a post update was not successful.  Is null on success.\n',
          ),
        ),
        preference_key: v.pipe(
          v.string(),
          v.description(
            "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
          ),
        ),
        result: v.pipe(
          v.string(),
          v.description(
            "One of: success, error, warning. <br /><br /> A success result indicates that the post update was submitted successfully. Note that post updates may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post update to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post update from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
          ),
        ),
        session: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePostsPostId = os
  .route({
    method: 'DELETE',
    path: '/posts/{post_id}',
    tags: ['posts'],
    summary: 'Delete a post',
    description:
      "Users can delete posts they have made that have been satisfied or withdrawn or that have expired. Deleting posts isn't intended to be a normal part of the posting process since it makes reposting and viewing old posts harder.\n",
    successDescription: 'Post deleted.',
  })
  .input(v.object({ post_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPostsPostIdBookmark = os
  .route({
    method: 'PUT',
    path: '/posts/{post_id}/bookmark',
    tags: ['posts'],
    summary: 'Bookmark a post',
    successDescription: 'The post has been bookmarked.',
  })
  .input(v.object({ post_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePostsPostIdBookmark = os
  .route({
    method: 'DELETE',
    path: '/posts/{post_id}/bookmark',
    tags: ['posts'],
    summary: 'Delete a post bookmark',
    successDescription: 'Bookmark deleted.',
  })
  .input(v.object({ post_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostsPostIdDisplay = os
  .route({
    method: 'GET',
    path: '/posts/{post_id}/display',
    tags: ['posts'],
    summary: 'Retrieve post display data',
    description:
      'Retrieve a post and other data related to the post that is useful for displaying the post such as data about the user who posted the post and the groups the post was posted on.\n',
    successDescription: 'The post and related data.',
  })
  .input(v.object({ post_id: v.string() }))
  .output(
    v.partial(
      v.object({
        author: UserSchema,
        author_offer_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Count of offer posts made by the post author in the last 90 days.'),
        ),
        author_posts: v.pipe(
          v.array(PostSchema),
          v.description(
            'Other active posts from the post author in the last 90 days. A maximum of 30 posts will be returned.\n',
          ),
        ),
        author_wanted_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Count of wanted posts made by the post author in the last 90 days.'),
        ),
        bookmarked: v.pipe(
          v.boolean(),
          v.description(
            "Whether or not the current user has bookmarked this post.  Will be null for api key requests and for the current users' posts.",
          ),
        ),
        feedback: v.pipe(
          v.array(FeedbackSchema),
          v.description('Feedback the current user has left on the post author.'),
        ),
        groups: v.pipe(v.array(GroupSchema), v.description('The groups the post is published on.')),
        post: PostSchema,
        replied: v.pipe(
          v.boolean(),
          v.description(
            "Whether or not the current user has replied to this post.  Will be null for api key requests and for the current users' posts.",
          ),
        ),
        user_can_reply: v.pipe(
          v.boolean(),
          v.description(
            'Whether or not the current user (if any) can reply to this post. Unverified users cannot reply to posts until they verify their account.\n',
          ),
        ),
        viewed: v.pipe(
          v.boolean(),
          v.description(
            "Whether or not the current user has previously viewed this post.  Will be null for api key requests and for the current users' posts.",
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPostsPostIdPromise = os
  .route({
    method: 'PUT',
    path: '/posts/{post_id}/promise',
    tags: ['posts'],
    summary: 'Promise an offer post',
    description:
      'Mark an offer by the current user as promised to someone. This helps people viewing the post know that the items being offered may soon be given away as long as the person who was promised the items picks them up.\n',
    successDescription: 'The updated post.',
  })
  .input(v.object({ post_id: v.string() }))
  .output(PostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostsPostIdReply = os
  .route({
    method: 'POST',
    path: '/posts/{post_id}/reply',
    tags: ['posts'],
    summary: 'Reply to a post',
    description: 'Send a reply to a post from the current user to the post author.',
    successDescription: 'The reply has been sent.',
  })
  .input(v.object({ post_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostsPostIdReport = os
  .route({
    method: 'POST',
    path: '/posts/{post_id}/report',
    tags: ['posts'],
    summary: 'Report a post',
    description: 'Reports a post to be reviewed by the moderators.',
    successDescription: 'The post has been reported.',
  })
  .input(v.object({ post_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPostsPostIdSatisfy = os
  .route({
    method: 'PUT',
    path: '/posts/{post_id}/satisfy',
    tags: ['posts'],
    summary: 'Satisfy a post',
    description:
      'Mark an offer or wanted post by the current user as satisfied (eg. an offer has been taken or a wanted has been received).',
    successDescription: 'The updated post.',
  })
  .input(v.object({ post_id: v.string() }))
  .output(PostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostsPostIdShare = os
  .route({
    method: 'POST',
    path: '/posts/{post_id}/share',
    tags: ['posts'],
    summary: 'Share a post',
    description:
      'Forwards a copy of the post to the current user so that they can forward it to friends.',
    successDescription: 'Post shared.',
  })
  .input(v.object({ post_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPostsPostIdUnpromise = os
  .route({
    method: 'PUT',
    path: '/posts/{post_id}/unpromise',
    tags: ['posts'],
    summary: 'Unpromise an offer post',
    description: 'Mark an offer by the current user as unpromised.',
    successDescription: 'The updated post.',
  })
  .input(v.object({ post_id: v.string() }))
  .output(PostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPostsPostIdWithdraw = os
  .route({
    method: 'PUT',
    path: '/posts/{post_id}/withdraw',
    tags: ['posts'],
    summary: 'Withdraw a post',
    description: 'Mark an offer or wanted post by the current user as withdrawn.',
    successDescription: 'The updated post.',
  })
  .input(v.object({ post_id: v.string() }))
  .output(PostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
