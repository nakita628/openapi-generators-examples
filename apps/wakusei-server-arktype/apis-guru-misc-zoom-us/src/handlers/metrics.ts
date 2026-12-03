import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMetricsClientFeedback = os
  .route({
    method: 'GET',
    path: '/metrics/client/feedback',
    tags: ['Dashboards'],
    summary: 'List Zoom meetings client feedback',
    description:
      'Retrieve survey results from [Zoom meetings client feedback](https://support.zoom.us/hc/en-us/articles/115005855266-End-of-Meeting-Feedback-Survey#h_e30d552b-6d8e-4e0a-a588-9ca8180c4dbf). <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.\n\n**Prerequisites:**\n* Business or higher account\n* [Feedback to Zoom](https://support.zoom.us/hc/en-us/articles/115005838023) enabled.\n\n**Scope:** `account:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
    successDescription: '**HTTP Status Code:** `200`<br>\nClient Feedback details returned.',
  })
  .input(
    type({
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
  .output(
    type({
      'client_feedbacks?': type(
        type({
          'feedback_id?': type('string').describe('Feedback Id'),
          'feedback_name?': type('string').describe('Feedback Name'),
          'participants_count?': type('number.integer').describe(
            'The number of participants that upvoted the feedback.',
          ),
        }),
      ).array(),
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Start date for this report'),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('End date for this report'),
      'total_records?': type('number.integer').describe(
        'The number of all records available across pages',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsClientFeedbackFeedbackId = os
  .route({
    method: 'GET',
    path: '/metrics/client/feedback/{feedbackId}',
    tags: ['Dashboards'],
    summary: 'Get zoom meetings client feedback',
    description:
      'Retrieve detailed information on a [Zoom meetings client feedback](https://support.zoom.us/hc/en-us/articles/115005855266-End-of-Meeting-Feedback-Survey#h_e30d552b-6d8e-4e0a-a588-9ca8180c4dbf). <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.\n\n**Prerequisites:**\n* Business or higher account\n* [Feedback to Zoom](https://support.zoom.us/hc/en-us/articles/115005838023) enabled.\n\n**Scope:** `dashboard_home:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`\n\n`',
    successDescription: '**HTTP Status Code:** `200`<br>\nClient Feedback details returned',
  })
  .input(
    type({
      feedbackId: type('string'),
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type(
      type(
        type({
          'from?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Start date for this report'),
          'to?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('End date for this report'),
        }),
      ).and(
        type({
          'next_page_token?': type('string').describe(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
          ),
          'page_size?': type('number.integer <= 300').describe(
            'The amount of records returns within a single API call. ',
          ),
        }).describe('Pagination object.'),
      ),
    ).and(
      type({
        'client_feedback_details?': type(
          type({
            'email?': type('string').describe('Email address of the participant.'),
            'meeting_id?': type('string').describe('Meeting ID'),
            'participant_name?': type('string').describe('Participant Name'),
            'time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Time at which the feedback was submitted by the participant.'),
          }),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsClientSatisfaction = os
  .route({
    method: 'GET',
    path: '/metrics/client/satisfaction',
    tags: ['Dashboards'],
    summary: 'List client meeting satisfaction',
    description:
      "If the [End of Meeting Feedback Survey](https://support.zoom.us/hc/en-us/articles/115005855266) option is enabled, attendees will be prompted with a survey window where they can tap either the **Thumbs Up** or **Thumbs Down** button that indicates their Zoom meeting experience. With this API, you can get information on the attendees' meeting satisfaction. Specify a monthly date range for the query using the from and to query parameters. The month should fall within the last six months.\n\nTo get information on the survey results with negative experiences (indicated by **Thumbs Down**), use the [Get Zoom Meetings Client Feedback API](https://marketplace.zoom.us/docs/api-reference/zoom-api/dashboards/dashboardclientfeedbackdetail).<br>\n**Scopes:** `dashboard:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`",
    successDescription: '**HTTP Status Code:** `200`<br>\nClient satisfaction data returned. ',
  })
  .input(
    type({
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
  .output(
    type({
      'client_satisfaction?': type(
        type({
          'date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date of the report.'),
          'good_count?': type('number.integer').describe(
            'The total number of "thumbs up" received for this meeting.',
          ),
          'none_count?': type('number.integer').describe(
            "The total number of attendees who didn't submit any response (neither thumbs up nor thumbs down).",
          ),
          'not_good_count?': type('number.integer').describe(
            'The total number of "thumbs down" received for this meeting.',
          ),
          'satisfaction_percent?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Satisfaction Percentage.\nThe satisfaction percentage is calculated as `(good_count + none_count)` / `total_count`.',
            ),
        }),
      ).array(),
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe("Start date for this report in 'yyyy-mm-dd' format."),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe("End date for this report in 'yyyy-mm-dd' format."),
      'total_records?': type('number.integer').describe(
        'The total number of records available across all pages.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsCrc = os
  .route({
    method: 'GET',
    path: '/metrics/crc',
    tags: ['Dashboards'],
    summary: 'Get CRC port usage',
    description:
      'A Cloud Room Connector allows H.323/SIP endpoints to connect to a Zoom meeting. \n\nUse this API to get the hour by hour CRC Port usage for a specified period of time. <aside class=\'notice\'>We will provide the report for a maximum of one month. For example, if "from" is set to "2017-08-05" and "to" is set to "2017-10-10", we will adjust "from" to "2017-09-10".</aside><br><br>\n**Prerequisites:**<br>\n* Business, Education or API Plan.\n* Room Connector must be enabled on the account.<br><br>\n**Scopes:** `dashboard_crc:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy` ',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nCRC usage returned.<br>\nOnly available for paid accounts that have enabled the Dashboard feature.',
  })
  .input(
    type({
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
  .output(
    type(
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Start date for this report.'),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('End date for this report.'),
      }),
    ).and(
      type({
        'crc_ports_usage?': type(
          type({
            'crc_ports_hour_usage?': type(
              type({
                'hour?': type('string').describe(
                  'Hour in the day, during which the CRC was used. For example if the CRC was used at 11 pm, the value of this field will be 23.',
                ),
                'max_usage?': type('number.integer').describe(
                  'The maximum number of concurrent ports that are being used in that hour.',
                ),
                'total_usage?': type('number.integer').describe(
                  'The total number of H.323/SIP connections in that hour.',
                ),
              }),
            ).array(),
            'date_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time of the port usage.'),
          }),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsIm = os
  .route({
    method: 'GET',
    path: '/metrics/im',
    tags: ['Dashboards'],
    summary: 'Get IM metrics',
    description:
      'Get [metrics](https://support.zoom.us/hc/en-us/articles/204654719-Dashboard#h_cc7e9749-1c70-4afb-a9a2-9680654821e4) on how users are utilizing the Zoom Chat Client.<br><br> <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.\n**Scope:** `dashboard_im:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Resource-intensive`<br>\n**Prerequisites:**<br>\n* Business or a higher plan.\n\n',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nIM details returned.<br>\nOnly available for paid accounts that have enabled the dashboard feature.',
  })
  .input(
    type({
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type(
      type(
        type({
          'from?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Start date for this report.'),
          'to?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('End date for this report.'),
        }),
      ).and(
        type({
          'next_page_token?': type('string').describe(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
          'page_count?': type('number.integer').describe(
            'The number of pages returned for the request made.',
          ),
          'page_size?': type('number.integer <= 300').describe(
            'The number of records returned within a single API call.',
          ),
          'total_records?': type('number.integer').describe(
            'The number of all records available across pages.',
          ),
        }).describe('Pagination object.'),
      ),
    ).and(
      type({
        'users?': type(
          type({
            'calls_receive?': type('number.integer').describe(
              'Total number of instant meeting calls received by the user.',
            ),
            'calls_send?': type('number.integer').describe(
              'Total number of instant meeting calls made by the user.',
            ),
            'email?': type('string.email').describe('User email.'),
            'emoji_receive?': type('number.integer').describe(
              'Total number of emojis received by the user.',
            ),
            'emoji_send?': type('number.integer').describe(
              'Total number of emojis sent by the user.',
            ),
            'files_receive?': type('number.integer').describe(
              'Total number of files received by the user.',
            ),
            'files_send?': type('number.integer').describe(
              'Total number of files sent by the user.',
            ),
            'group_receive?': type('number.integer').describe(
              'Total number of messages received by the user in channels.',
            ),
            'group_send?': type('number.integer').describe(
              'Total number of messages sent by the user in channels.',
            ),
            'images_receive?': type('number.integer').describe(
              'Total number of images received by the user.',
            ),
            'images_send?': type('number.integer').describe(
              'Total number of images sent by the user.',
            ),
            'total_receive?': type('number.integer').describe(
              'Total number of messages received by the user.',
            ),
            'total_send?': type('number.integer').describe(
              'Total number of messages sent by the user.',
            ),
            'user_id?': type('string').describe('User ID.'),
            'user_name?': type('string').describe('User display name.'),
            'videos_receive?': type('number.integer').describe(
              'Total number of video files received by the user. ',
            ),
            'videos_send?': type('number.integer').describe(
              'Total number of video files sent by the user.',
            ),
            'voice_receive?': type('number.integer').describe(
              'Total number of voice files received by the user.',
            ),
            'voice_send?': type('number.integer').describe(
              'Total number of voice files sent by the user.',
            ),
          }),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsIssuesZoomrooms = os
  .route({
    method: 'GET',
    path: '/metrics/issues/zoomrooms',
    tags: ['Dashboards'],
    summary: 'Get top 25 Zoom Rooms with issues',
    description:
      'Get information on top 25 Zoom Rooms with issues in a month. The month specified with the "from" and "to" range should fall within the last six months.<br>\n**Scope:** `dashboard_home:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Business or a higher plan.\n* Zoom Room must be enabled in the account.',
    successDescription: '**HTTP Status Code:** `200`<br>\nZoom Room with issue details returned',
  })
  .input(
    type({
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
  .output(
    type(
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Start date for this report'),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('End date for this report'),
        'total_records?': type('number.integer').describe(
          'The number of all records available across pages',
        ),
      }),
    ).and(
      type({
        'zoom_rooms?': type(
          type({
            'id?': type('string').describe('Zoom Room ID'),
            'issues_count?': type('number.integer').describe('Issue Count of Zoom Room'),
            'room_name?': type('string').describe('Zoom Room Name'),
          }),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsIssuesZoomroomsZoomroomId = os
  .route({
    method: 'GET',
    path: '/metrics/issues/zoomrooms/{zoomroomId}',
    tags: ['Dashboards'],
    summary: 'Get issues of Zoom Rooms',
    description:
      'Get information about the issues that occured on the Top 25 **Zoom Rooms with issues** in an acount. <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.\n\n**Scope:** `dashboard_home:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:** <br>\n* Business or a higher plan.\n* Zoom Room must be enabled in the account.',
    successDescription: '**HTTP Status Code:** `200`<br>\nZoom Room with issue details returned',
  })
  .input(
    type({
      zoomroomId: type('string'),
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type(
      type(
        type({
          'from?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Start date for this report'),
          'to?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('End date for this report'),
        }),
      ).and(
        type({
          'next_page_token?': type('string').describe(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
          'page_count?': type('number.integer').describe(
            'The number of pages returned for the request made.',
          ),
          'page_size?': type('number.integer <= 300').describe(
            'The number of records returned within a single API call.',
          ),
          'total_records?': type('number.integer').describe(
            'The number of all records available across pages.',
          ),
        }).describe('Pagination object.'),
      ),
    ).and(
      type({
        'issue_details?': type(
          type({
            'issue?': type('string').describe(
              'Zoom Room Issue Detail.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
            ),
            'time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Time at which the issue was encountered.'),
          }),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsMeetings = os
  .route({
    method: 'GET',
    path: '/metrics/meetings',
    tags: ['Dashboards'],
    summary: 'List meetings',
    description:
      'List total live or past meetings that occurred during a specified period of time. This overview will show if features such as audio, video, screen sharing, and recording were being used in the meeting. You can also see the license types of each user on your account.<br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.<br>\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Resource-intensive`<br><br>\n**Prerequisites:** <br>\n* Business or a higher plan.<br><br>',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nMeetings returned.<br>\nOnly available for paid accounts that have dashboard feature enabled.',
  })
  .input(
    type({
      'type?': type("'past' | 'pastOne' | 'live'"),
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'next_page_token?': type('string'),
      'include_fields?': type("'tracking_fields'"),
    }),
  )
  .output(
    type(
      type(
        type({
          'from?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("Start date for this report in 'yyyy-mm-dd' format."),
          'to?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("End date for this report in 'yyyy-mm-dd' format."),
        }),
      ).and(
        type({
          'next_page_token?': type('string').describe(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
          'page_count?': type('number.integer').describe(
            'The number of pages returned for the request made.',
          ),
          'page_size?': type('number.integer <= 300').describe(
            'The number of records returned within a single API call.',
          ),
          'total_records?': type('number.integer').describe(
            'The number of all records available across pages.',
          ),
        }).describe('Pagination object.'),
      ),
    ).and(
      type({
        'meetings?': type(
          type({
            'custom_keys?': type(
              type(
                type({
                  'key?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                    )
                    .describe('Custom key associated with the meeting.'),
                  'value?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                    )
                    .describe('Value of the custom key associated with the meeting.'),
                }),
              ).array(),
            )
              .and(type('unknown[] <= 10'))
              .describe('Custom keys and values assigned to the meeting.'),
            'dept?': type('string').describe('Department of the host.'),
            'duration?': type('string').describe(
              'Meeting duration. Formatted as hh:mm:ss, for example: `16:08` for 16 minutes and 8 seconds.',
            ),
            'email?': type('string').describe('Email address of the host.'),
            'end_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Meeting end time.'),
            'has_3rd_party_audio?': type('boolean').describe(
              'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
            ),
            'has_pstn?': type('boolean').describe(
              'Indicates whether or not the PSTN was used in the meeting.',
            ),
            'has_recording?': type('boolean').describe(
              'Indicates whether or not the recording feature was used in the meeting. ',
            ),
            'has_screen_share?': type('boolean').describe(
              'Indicates whether or not screenshare feature was used in the meeting.',
            ),
            'has_sip?': type('boolean').describe(
              'Indicates whether or not someone joined the meeting using SIP.',
            ),
            'has_video?': type('boolean').describe(
              'Indicates whether or not video was used in the meeting.',
            ),
            'has_voip?': type('boolean').describe(
              'Indicates whether or not VoIP was used in the meeting.',
            ),
            'host?': type('string').describe('Host display name.'),
            'id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
              ),
            'in_room_participants?': type('number.integer').describe(
              'The number of Zoom Room participants in the meeting.',
            ),
            'participants?': type('number.integer').describe('Meeting participant count.'),
            'start_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Meeting start time.'),
            'topic?': type('string').describe('Meeting topic.'),
            'tracking_fields?': type(
              type({
                'field?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                  )
                  .describe('Label of the tracking field.'),
                'value?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                  )
                  .describe('Value of the tracking field.'),
              }),
            )
              .array()
              .describe('Tracking fields and values assigned to the meeting.'),
            'user_type?': type('string').describe('License type of the user.'),
            'uuid?': type('string.uuid').describe(
              "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
            ),
          }).describe('Meeting metric details.'),
        )
          .array()
          .describe('Array of meeting objects.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsMeetingsMeetingId = os
  .route({
    method: 'GET',
    path: '/metrics/meetings/{meetingId}',
    tags: ['Dashboards'],
    summary: 'Get meeting details',
    description:
      'Get details on live or past meetings. This overview will show if features such as audio, video, screen sharing, and recording were being used in the meeting. You can also see the license types of each user on your account.<br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.  <br>\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:** <br>\n* Business or a higher plan.',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nMeeting returned.<br>\nOnly available for paid accounts that have enabled the dashboard feature.',
  })
  .input(type({ meetingId: type('string'), 'type?': type("'past' | 'pastOne' | 'live'") }))
  .output(
    type({
      'custom_keys?': type(
        type(
          type({
            'key?': type('string')
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe('Custom key associated with the meetinh.'),
            'value?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('Value of the custom key associated with the meeting.'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('Custom keys and values assigned to the meeting.'),
      'dept?': type('string').describe('Department of the host.'),
      'duration?': type('string').describe('Meeting duration.'),
      'email?': type('string').describe('Email address of the host.'),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Meeting end time.'),
      'has_3rd_party_audio?': type('boolean').describe(
        'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
      ),
      'has_pstn?': type('boolean').describe(
        'Indicates whether or not the PSTN was used in the meeting.',
      ),
      'has_recording?': type('boolean').describe(
        'Indicates whether or not the recording feature was used in the meeting. ',
      ),
      'has_screen_share?': type('boolean').describe(
        'Indicates whether or not screenshare feature was used in the meeting.',
      ),
      'has_sip?': type('boolean').describe(
        'Indicates whether or not someone joined the meeting using SIP.',
      ),
      'has_video?': type('boolean').describe(
        'Indicates whether or not video was used in the meeting.',
      ),
      'has_voip?': type('boolean').describe(
        'Indicates whether or not VoIP was used in the meeting.',
      ),
      'host?': type('string').describe('Host display name.'),
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
        ),
      'in_room_participants?': type('number.integer').describe(
        'The number of Zoom Room participants in the meeting.',
      ),
      'participants?': type('number.integer').describe('Meeting participant count.'),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Meeting start time.'),
      'topic?': type('string').describe('Meeting topic.'),
      'user_type?': type('string').describe('License type of the user.'),
      'uuid?': type('string.uuid').describe(
        "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
      ),
    }).describe('Meeting metric details.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsMeetingsMeetingIdParticipants = os
  .route({
    method: 'GET',
    path: '/metrics/meetings/{meetingId}/participants',
    tags: ['Dashboards'],
    summary: 'List meeting participants',
    description:
      'Get a list of participants from live or past meetings.<br><br>\nIf you do not provide the `type` query parameter, the default value will be set to `live` and thus, you will only see metrics for participants in a live meeting, if any meeting is currently being conducted. To view metrics on past meeting participants, provide the appropriate value for `type`. <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.\n\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:** Business or a higher plan.',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nMeeting participants returned.<br>\nOnly available for paid accounts that have enabled the dashboard feature.',
  })
  .input(
    type({
      meetingId: type('string'),
      'type?': type("'past' | 'pastOne' | 'live'"),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'next_page_token?': type('string'),
      'include_fields?': type("'registrant_id'"),
    }),
  )
  .output(
    type(
      type({
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_count?': type('number.integer').describe(
          'The number of pages returned for the request made.',
        ),
        'page_size?': type('number.integer <= 300').describe(
          'The number of records returned within a single API call.',
        ),
        'total_records?': type('number.integer').describe(
          'The number of all records available across pages.',
        ),
      }).describe('Pagination object.'),
    ).and(
      type({
        'participants?': type(
          type({
            'audio_quality?': type("' ' | 'good' | 'fair' | 'poor' | 'bad'").describe(
              'Audio quality of the participant.',
            ),
            'camera?': type('string').describe(
              'The type of camera used by participant during the meeting.',
            ),
            'connection_type?': type('string').describe('Participant connection type.'),
            'customer_key?': type('string')
              .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
              .describe(
                'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
              ),
            'data_center?': type('string').describe(
              "Data Center where participant's meeting data is stored.",
            ),
            'device?': type('string').describe(
              'The type of device using which the participant joined the meeting. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
            ),
            'domain?': type('string').describe("Participant's PC domain."),
            'email?': type('string.email').describe('Email address of the participant.'),
            'harddisk_id?': type('string').describe("Participant's hard disk ID."),
            'id?': type('string.uuid').describe(
              'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
            ),
            'in_room_participants?': type('number.integer').describe(
              'The number of participants who joined via Zoom Room.',
            ),
            'ip_address?': type('string').describe("Participant's IP address."),
            'join_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time at which participant joined the meeting.'),
            'leave_reason?': type('string').describe(
              'Possible reasons for why participant left the meeting.',
            ),
            'leave_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The time at which a participant left the meeting. For live meetings, this field will only be returned if a participant has left the ongoing meeting.',
            ),
            'location?': type('string').describe("Participant's location."),
            'mac_addr?': type('string').describe("Participant's MAC address."),
            'microphone?': type('string').describe(
              'The type of Microphone that participant used during the meeting.',
            ),
            'network_type?': type(
              "'Wired' | 'Wifi' | 'PPP' | 'Cellular (3G and 4G)' | 'Others'",
            ).describe("Participant's network type."),
            'pc_name?': type('string').describe("Name of Participant's PC."),
            'recording?': type('boolean').describe(
              'Indicates whether or not recording was used during the meeting.',
            ),
            'registrant_id?': type('string').describe(
              'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter. This is not supported for `live` meeting types.',
            ),
            'screen_share_quality?': type("' ' | 'good' | 'fair' | 'poor' | 'bad'").describe(
              'Screen share quality of the participant.',
            ),
            'share_application?': type('boolean').describe(
              'Indicates whether or not a user selected to share an iPhone/iPad app during the screenshare. ',
            ),
            'share_desktop?': type('boolean').describe(
              'Indicates whether or not a user selected to share their desktop during the screenshare. ',
            ),
            'share_whiteboard?': type('boolean').describe(
              'Indicates whether or not a user selected to share their whiteboard during the screenshare. ',
            ),
            'speaker?': type('string').describe(
              'The type of speaker participant used during the meeting.',
            ),
            'status?': type("'in_meeting' | 'in_waiting_room'").describe(
              'Indicates whether the participant is in the waiting room or in the meeting. \n\nThe value of this field can be `in_meeting` or `in_waiting_room`.',
            ),
            'user_id?': type('string').describe(
              'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
            ),
            'user_name?': type('string').describe('Participant display name.'),
            'version?': type('string').describe("Participant's Zoom Client version."),
            'video_quality?': type("' ' | 'good' | 'fair' | 'poor' | 'bad'").describe(
              'Video quality of the participant.',
            ),
          }),
        )
          .array()
          .describe(
            'Array of participant session objects. If a participant left a meeting and rejoined the same meeting, their information will appear multiple times (as many times as they joined the meeting).',
          ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsMeetingsMeetingIdParticipantsQos = os
  .route({
    method: 'GET',
    path: '/metrics/meetings/{meetingId}/participants/qos',
    tags: ['Dashboards'],
    summary: 'List meeting participants QoS',
    description:
      'Get a list of meeting participants from live or past meetings along with the quality of service they recieve during the meeting such as connection quality for sending/receiving video, audio, and shared content.<br>If you do not provide the `type` query parameter, the default value will be set to `live` and thus, you will only see metrics for participants in a live meeting, if any meeting is currently being conducted. To view metrics on past meeting participants, provide the appropriate value for `type`.<br> <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.<br><br>\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:** <br>\n* Business or a higher plan.',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nMeeting participants returned.<br>\nOnly available for paid accounts that have enabled the dashboard feature.',
  })
  .input(
    type({
      meetingId: type('string'),
      'type?': type("'past' | 'pastOne' | 'live'"),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 10'),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of pages returned for the request made.'),
        'page_size?': type('number.integer <= 10').describe('The number of items per page.'),
        'total_records?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of all records available across pages.'),
      }).describe('Pagination object.'),
    )
      .and(
        type({
          'participants?': type(
            type({
              'device?': type('string').describe(
                'The type of device using which the participant joined the meeting.',
              ),
              'domain?': type('string').describe("Participant's PC domain."),
              'harddisk_id?': type('string').describe("Participant's hard disk ID."),
              'ip_address?': type('string').describe("Participant's IP address."),
              'join_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The time at which participant joined the meeting.'),
              'leave_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The time at which participant left the meeting.'),
              'location?': type('string').describe("Participant's location."),
              'mac_addr?': type('string').describe("Participant's MAC address."),
              'pc_name?': type('string').describe("Participant's PC name."),
              'user_id?': type('string.uuid').describe('Participant ID.'),
              'user_name?': type('string').describe('Participant display name.'),
              'user_qos?': type(
                type({
                  'as_device_from_crc?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe(
                    'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                  ),
                  'as_device_to_crc?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe(
                    'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                  ),
                  'as_input?': type(
                    type({
                      'avg_loss?': type('string').describe(
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      ),
                      'bitrate?': type('string').describe(
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      ),
                      'jitter?': type('string').describe(
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      ),
                      'latency?': type('string').describe(
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      ),
                      'max_loss?': type('string').describe(
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      ),
                    }).describe('Quality of Service object.'),
                  )
                    .and(
                      type({
                        'frame_rate?': type('string').describe(
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        ),
                        'resolution?': type('string').describe(
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                        ),
                      }),
                    )
                    .describe('Quality of service object.'),
                  'as_output?': type(
                    type({
                      'avg_loss?': type('string').describe(
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      ),
                      'bitrate?': type('string').describe(
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      ),
                      'jitter?': type('string').describe(
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      ),
                      'latency?': type('string').describe(
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      ),
                      'max_loss?': type('string').describe(
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      ),
                    }).describe('Quality of Service object.'),
                  )
                    .and(
                      type({
                        'frame_rate?': type('string').describe(
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        ),
                        'resolution?': type('string').describe(
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                        ),
                      }),
                    )
                    .describe('Quality of service object.'),
                  'audio_device_from_crc?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe(
                    'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                  ),
                  'audio_device_to_crc?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe(
                    'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                  ),
                  'audio_input?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe('Quality of Service object.'),
                  'audio_output?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe('Quality of Service object.'),
                  'cpu_usage?': type({
                    'system_max_cpu_usage?': type('string').describe('System Maximum CPU Usage'),
                    'zoom_avg_cpu_usage?': type('string').describe('Zoom Average CPU Usage'),
                    'zoom_max_cpu_usage?': type('string').describe('Zoom Maximum CPU Usage'),
                    'zoom_min_cpu_usage?': type('string').describe('Zoom Minimum CPU Usage'),
                  }),
                  'date_time?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Date-time of QOS'),
                  'video_device_from_crc?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe(
                    'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                  ),
                  'video_device_to_crc?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe(
                    'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                  ),
                  'video_input?': type(
                    type({
                      'avg_loss?': type('string').describe(
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      ),
                      'bitrate?': type('string').describe(
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      ),
                      'jitter?': type('string').describe(
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      ),
                      'latency?': type('string').describe(
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      ),
                      'max_loss?': type('string').describe(
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      ),
                    }).describe('Quality of Service object.'),
                  )
                    .and(
                      type({
                        'frame_rate?': type('string').describe(
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        ),
                        'resolution?': type('string').describe(
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                        ),
                      }),
                    )
                    .describe('Quality of service object.'),
                  'video_output?': type(
                    type({
                      'avg_loss?': type('string').describe(
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      ),
                      'bitrate?': type('string').describe(
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      ),
                      'jitter?': type('string').describe(
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      ),
                      'latency?': type('string').describe(
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      ),
                      'max_loss?': type('string').describe(
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      ),
                    }).describe('Quality of Service object.'),
                  )
                    .and(
                      type({
                        'frame_rate?': type('string').describe(
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        ),
                        'resolution?': type('string').describe(
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                        ),
                      }),
                    )
                    .describe('Quality of service object.'),
                }),
              )
                .array()
                .describe('Quality of service provided to the user.'),
              'version?': type('string').describe("Participant's Zoom Client version."),
            }).describe('Participant QOS.'),
          )
            .array()
            .describe('Array of user objects.'),
        }),
      )
      .describe('Participant QOS list.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsMeetingsMeetingIdParticipantsSatisfaction = os
  .route({
    method: 'GET',
    path: '/metrics/meetings/{meetingId}/participants/satisfaction',
    tags: ['Dashboards'],
    summary: 'Get post meeting feedback',
    description:
      'When a meeting ends, each attendee will be prompted to share their meeting experience by clicking either thumbs up or thumbs down. Use this API to retrieve the feedback submitted for a specific meeting. Note that this API only works for meetings scheduled after December 20, 2020.\n\n**Prerequisites:**\n* [Feedback to Zoom](https://support.zoom.us/hc/en-us/articles/115005838023) setting must be enabled by the participant prior to the meeting.\n* The user making the API request must be enrolled in a Business or a higher plan.\n\n<br> **Scope:** `dashboard_meetings:read:admiin`\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>',
    successDescription: '**HTTP Status Code:** `200`<br>\n\n',
  })
  .input(
    type({
      meetingId: type('string'),
      'type?': type("'past' | 'pastOne' | 'live'"),
      'next_page_token?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
    }),
  )
  .output(
    type({
      'next_page_token?': type('string').describe(
        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      ),
      'page_size?': type('number.integer').describe(
        'The number of records returned within a single API call.',
      ),
      'participants?': type(
        type({
          'date_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and time at which the feedback was submitted.'),
          'email?': type('string.email').describe('Email address of the participant.'),
          'quality?': type("'GOOD' | 'NOT GOOD'").describe(
            'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
          ),
          'user_id?': type('string').describe('User ID of the participant.'),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsMeetingsMeetingIdParticipantsSharing = os
  .route({
    method: 'GET',
    path: '/metrics/meetings/{meetingId}/participants/sharing',
    tags: ['Dashboards'],
    summary: 'Get sharing/recording details',
    description:
      'Retrieve the sharing and recording details of participants from live or past meetings.<br>\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:** <br>\n* Business or a higher plan.',
    successDescription: '**HTTP Status Code:** `200`<br>\nMeeting participants returned.',
  })
  .input(
    type({
      meetingId: type('string'),
      'type?': type("'past' | 'pastOne' | 'live'"),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_count?': type('number.integer').describe(
          'The number of pages returned for the request made.',
        ),
        'page_size?': type('number.integer <= 300').describe(
          'The number of records returned within a single API call.',
        ),
        'total_records?': type('number.integer').describe(
          'The number of all records available across pages.',
        ),
      }).describe('Pagination object.'),
    ).and(
      type({
        'participants?': type(
          type({
            'details?': type(
              type({
                'content?': type('string').describe('Type of content shared.'),
                'end_time?': type('string').describe('End time of sharing.'),
                'start_time?': type('string').describe('Start time of sharing.'),
              }),
            )
              .array()
              .describe('Array of sharing and recording details.'),
            'id?': type('string').describe(
              'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
            ),
            'user_id?': type('string').describe(
              'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
            ),
            'user_name?': type('string').describe('Participant display name.'),
          }),
        )
          .array()
          .describe('Array of participants.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsMeetingsMeetingIdParticipantsParticipantIdQos = os
  .route({
    method: 'GET',
    path: '/metrics/meetings/{meetingId}/participants/{participantId}/qos',
    tags: ['Dashboards'],
    summary: 'Get meeting participant QoS',
    description:
      'Retrieve the quality of service for participants from live or past meetings. This data indicates the connection quality for sending/receiving video, audio, and shared content. If nothing is being sent or received at that time, no information will be shown in the fields. <br><br>\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nMeeting participant QOS returned.<br>\nOnly available for paid account that have enabled the dashboard feature.',
  })
  .input(
    type({
      meetingId: type('string'),
      participantId: type('string'),
      'type?': type("'past' | 'pastOne' | 'live'"),
    }),
  )
  .output(
    type({
      'device?': type('string').describe(
        'The type of device using which the participant joined the meeting.',
      ),
      'domain?': type('string').describe("Participant's PC domain."),
      'harddisk_id?': type('string').describe("Participant's hard disk ID."),
      'ip_address?': type('string').describe("Participant's IP address."),
      'join_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which participant joined the meeting.'),
      'leave_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which participant left the meeting.'),
      'location?': type('string').describe("Participant's location."),
      'mac_addr?': type('string').describe("Participant's MAC address."),
      'pc_name?': type('string').describe("Participant's PC name."),
      'user_id?': type('string.uuid').describe('Participant ID.'),
      'user_name?': type('string').describe('Participant display name.'),
      'user_qos?': type(
        type({
          'as_device_from_crc?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe(
            'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
          ),
          'as_device_to_crc?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe(
            'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
          ),
          'as_input?': type(
            type({
              'avg_loss?': type('string').describe(
                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              ),
              'bitrate?': type('string').describe(
                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              ),
              'jitter?': type('string').describe(
                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              ),
              'latency?': type('string').describe(
                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              ),
              'max_loss?': type('string').describe(
                'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              ),
            }).describe('Quality of Service object.'),
          )
            .and(
              type({
                'frame_rate?': type('string').describe(
                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                ),
                'resolution?': type('string').describe(
                  'The number of pixels in each dimension that can be displayed by your video camera.',
                ),
              }),
            )
            .describe('Quality of service object.'),
          'as_output?': type(
            type({
              'avg_loss?': type('string').describe(
                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              ),
              'bitrate?': type('string').describe(
                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              ),
              'jitter?': type('string').describe(
                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              ),
              'latency?': type('string').describe(
                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              ),
              'max_loss?': type('string').describe(
                'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              ),
            }).describe('Quality of Service object.'),
          )
            .and(
              type({
                'frame_rate?': type('string').describe(
                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                ),
                'resolution?': type('string').describe(
                  'The number of pixels in each dimension that can be displayed by your video camera.',
                ),
              }),
            )
            .describe('Quality of service object.'),
          'audio_device_from_crc?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe(
            'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
          ),
          'audio_device_to_crc?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe(
            'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
          ),
          'audio_input?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe('Quality of Service object.'),
          'audio_output?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe('Quality of Service object.'),
          'cpu_usage?': type({
            'system_max_cpu_usage?': type('string').describe('System Maximum CPU Usage'),
            'zoom_avg_cpu_usage?': type('string').describe('Zoom Average CPU Usage'),
            'zoom_max_cpu_usage?': type('string').describe('Zoom Maximum CPU Usage'),
            'zoom_min_cpu_usage?': type('string').describe('Zoom Minimum CPU Usage'),
          }),
          'date_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date-time of QOS'),
          'video_device_from_crc?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe(
            'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
          ),
          'video_device_to_crc?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe(
            'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
          ),
          'video_input?': type(
            type({
              'avg_loss?': type('string').describe(
                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              ),
              'bitrate?': type('string').describe(
                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              ),
              'jitter?': type('string').describe(
                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              ),
              'latency?': type('string').describe(
                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              ),
              'max_loss?': type('string').describe(
                'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              ),
            }).describe('Quality of Service object.'),
          )
            .and(
              type({
                'frame_rate?': type('string').describe(
                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                ),
                'resolution?': type('string').describe(
                  'The number of pixels in each dimension that can be displayed by your video camera.',
                ),
              }),
            )
            .describe('Quality of service object.'),
          'video_output?': type(
            type({
              'avg_loss?': type('string').describe(
                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              ),
              'bitrate?': type('string').describe(
                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              ),
              'jitter?': type('string').describe(
                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              ),
              'latency?': type('string').describe(
                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              ),
              'max_loss?': type('string').describe(
                'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              ),
            }).describe('Quality of Service object.'),
          )
            .and(
              type({
                'frame_rate?': type('string').describe(
                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                ),
                'resolution?': type('string').describe(
                  'The number of pixels in each dimension that can be displayed by your video camera.',
                ),
              }),
            )
            .describe('Quality of service object.'),
        }),
      )
        .array()
        .describe('Quality of service provided to the user.'),
      'version?': type('string').describe("Participant's Zoom Client version."),
    }).describe('Participant QOS.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsWebinars = os
  .route({
    method: 'GET',
    path: '/metrics/webinars',
    tags: ['Dashboards'],
    summary: 'List webinars',
    description:
      'List all the live or past webinars from a specified period of time. <br><br>\n**Scopes:** `dashboard_webinars:read:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Resource-intensive`<br>\n**Prerequisites:**<br>\n* Business, Education or API Plan with Webinar add-on.\n\n\n',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nMeetings returned.<br>\nOnly available for paid accounts that have enabled the Dashboard feature.',
  })
  .input(
    type({
      'type?': type("'past' | 'live'"),
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type(
      type(
        type({
          'from?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("Start date for this report in 'yyyy-mm-dd' format."),
          'to?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("End date for this report in 'yyyy-mm-dd' format."),
        }),
      ).and(
        type({
          'next_page_token?': type('string').describe(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
          'page_count?': type('number.integer').describe(
            'The number of pages returned for the request made.',
          ),
          'page_size?': type('number.integer <= 300').describe(
            'The number of records returned within a single API call.',
          ),
          'total_records?': type('number.integer').describe(
            'The number of all records available across pages.',
          ),
        }).describe('Pagination object.'),
      ),
    ).and(
      type({
        'webinars?': type(
          type({
            'custom_keys?': type(
              type(
                type({
                  'key?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                    )
                    .describe('Custom key associated with the Webinar.'),
                  'value?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                    )
                    .describe('Value of the custom key associated with the Webinar.'),
                }),
              ).array(),
            )
              .and(type('unknown[] <= 10'))
              .describe('Custom keys and values assigned to the Webinar.'),
            'dept?': type('string').describe('Department of the host.'),
            'duration?': type('string').describe(
              'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
            ),
            'email?': type('string').describe('User email.'),
            'end_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Webinar end time.'),
            'has_3rd_party_audio?': type('boolean').describe(
              'Indicates whether or not TSP was used for the Webinar.',
            ),
            'has_pstn?': type('boolean').describe(
              'Indicates whether or not PSTN was used for the Webinar.',
            ),
            'has_recording?': type('boolean').describe(
              'Indicates whether or not recording was used for the Webinar.',
            ),
            'has_screen_share?': type('boolean').describe(
              'Indicates whether or not screen sharing was used for the Webinar.',
            ),
            'has_sip?': type('boolean').describe(
              'Indicates whether or not SIP was used for the Webinar.',
            ),
            'has_video?': type('boolean').describe(
              'Indicates whether or not video was used for the Webinar.',
            ),
            'has_voip?': type('boolean').describe(
              'Indicates whether or not VoIP was used for the Webinar.',
            ),
            'host?': type('string').describe('User display name.'),
            'id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
              ),
            'participants?': type('number.integer').describe('Webinar participant count.'),
            'start_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Webinar start time.'),
            'topic?': type('string').describe('Webinar topic.'),
            'user_type?': type('string').describe('User type.'),
            'uuid?': type('string.uuid').describe('Webinar UUID.'),
          }).describe('Webinar metric details.'),
        )
          .array()
          .describe('Array of webinar objects.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsWebinarsWebinarId = os
  .route({
    method: 'GET',
    path: '/metrics/webinars/{webinarId}',
    tags: ['Dashboards'],
    summary: 'Get webinar details',
    description:
      'Retrieve details from live or past webinars.<br><br>\n**Scopes:** `dashboard_webinars:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Business, Education or API Plan with Webinar add-on.\n\n',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nWebinar details returned.<br>\nOnly available for paid accounts that have enabled the Dashboard feature.',
  })
  .input(type({ webinarId: type('string'), 'type?': type("'past' | 'live'") }))
  .output(
    type({
      'custom_keys?': type(
        type(
          type({
            'key?': type('string')
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe('Custom key associated with the Webinar.'),
            'value?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('Value of the custom key associated with the Webinar.'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('Custom keys and values assigned to the Webinar.'),
      'dept?': type('string').describe('Department of the host.'),
      'duration?': type('string').describe(
        'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
      ),
      'email?': type('string').describe('User email.'),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Webinar end time.'),
      'has_3rd_party_audio?': type('boolean').describe(
        'Indicates whether or not TSP was used for the Webinar.',
      ),
      'has_pstn?': type('boolean').describe(
        'Indicates whether or not PSTN was used for the Webinar.',
      ),
      'has_recording?': type('boolean').describe(
        'Indicates whether or not recording was used for the Webinar.',
      ),
      'has_screen_share?': type('boolean').describe(
        'Indicates whether or not screen sharing was used for the Webinar.',
      ),
      'has_sip?': type('boolean').describe(
        'Indicates whether or not SIP was used for the Webinar.',
      ),
      'has_video?': type('boolean').describe(
        'Indicates whether or not video was used for the Webinar.',
      ),
      'has_voip?': type('boolean').describe(
        'Indicates whether or not VoIP was used for the Webinar.',
      ),
      'host?': type('string').describe('User display name.'),
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
        ),
      'participants?': type('number.integer').describe('Webinar participant count.'),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Webinar start time.'),
      'topic?': type('string').describe('Webinar topic.'),
      'user_type?': type('string').describe('User type.'),
      'uuid?': type('string.uuid').describe('Webinar UUID.'),
    }).describe('Webinar metric details.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsWebinarsWebinarIdParticipants = os
  .route({
    method: 'GET',
    path: '/metrics/webinars/{webinarId}/participants',
    tags: ['Dashboards'],
    summary: 'Get webinar participants',
    description:
      'Retrieve details on participants from live or past webinars.<br><br>\n**Scopes:** `dashboard_webinars:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Business, Education or API Plan with Webinar add-on.\n\n',
    successDescription: '**HTTP Status Code:** `200`<br>\nWebinar participants returned.',
  })
  .input(
    type({
      webinarId: type('string'),
      'type?': type("'past' | 'live'"),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'next_page_token?': type('string'),
      'include_fields?': type("'registrant_id'"),
    }),
  )
  .output(
    type(
      type({
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_count?': type('number.integer').describe(
          'The number of pages returned for the request made.',
        ),
        'page_size?': type('number.integer <= 300').describe(
          'The number of records returned within a single API call.',
        ),
        'total_records?': type('number.integer').describe(
          'The number of all records available across pages.',
        ),
      }).describe('Pagination object.'),
    ).and(
      type({
        'participants?': type(
          type({
            'audio_quality?': type("' ' | 'good' | 'fair' | 'poor' | 'bad'").describe(
              'Audio quality of the participant.',
            ),
            'connection_type?': type('string').describe('Participant connection type.'),
            'customer_key?': type('string')
              .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
              .describe(
                'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
              ),
            'data_center?': type('string').describe('Participant data center.'),
            'device?': type('string').describe(
              '\n\nThe type of device using which the participant joined the webinar. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
            ),
            'domain?': type('string').describe('Participant domain.'),
            'email?': type('string').describe('Email address of the participant.'),
            'harddisk_id?': type('string').describe('Participant hard disk ID.'),
            'id?': type('string.uuid').describe(
              'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
            ),
            'ip_address?': type('string').describe('Participant IP address.'),
            'join_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Participant join time.'),
            'leave_reason?': type('string').describe(
              'Possible reasons for why a participant left the Webinar.\n',
            ),
            'leave_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Participant leave time.'),
            'location?': type('string').describe('Participant location.'),
            'mac_addr?': type('string').describe('Participant MAC address.'),
            'microphone?': type('string').describe('Participant microphone.'),
            'network_type?': type('string').describe('Participant network type.'),
            'pc_name?': type('string').describe('Participant PC name.'),
            'recording?': type('boolean').describe('Participant record?'),
            'registrant_id?': type('string').describe(
              'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter.',
            ),
            'screen_share_quality?': type("' ' | 'good' | 'fair' | 'poor' | 'bad'").describe(
              'Screen share quality of the participant.',
            ),
            'share_application?': type('boolean').describe(
              'Did the participant share an application?',
            ),
            'share_desktop?': type('boolean').describe('Did the participant share their desktop?'),
            'share_whiteboard?': type('boolean').describe(
              'Did the participant share their whiteboard?',
            ),
            'speaker?': type('string').describe('Participant speaker.'),
            'user_id?': type('string').describe(
              'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
            ),
            'user_name?': type('string').describe('Participant display name.'),
            'version?': type('string').describe('Participant version.'),
            'video_quality?': type("' ' | 'good' | 'fair' | 'poor' | 'bad'").describe(
              'Video quality of the participant.',
            ),
          }),
        )
          .array()
          .describe('Array of user objects.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsWebinarsWebinarIdParticipantsQos = os
  .route({
    method: 'GET',
    path: '/metrics/webinars/{webinarId}/participants/qos',
    tags: ['Dashboards'],
    summary: 'List webinar participant QoS',
    description:
      'Retrieve a list of participants from live or past webinars and the quality of service they received.<br>This data indicates the connection quality for sending/receiving video, audio, and shared content. If nothing is being sent or received at that time, no information will be shown in the fields.<br>\n**Scopes:** `dashboard_webinars:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**\n* Business, Education or API Plan with Webinar add-on.\n\n',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nWebinar participants returned.<br>\nOnly available for paid accounts that have enabled the Dashboard feature.',
  })
  .input(
    type({
      webinarId: type('string'),
      'type?': type("'past' | 'live'"),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 10'),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of pages returned for the request made.'),
        'page_size?': type('number.integer <= 10').describe('The number of items per page.'),
        'total_records?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of all records available across pages.'),
      }).describe('Pagination object.'),
    )
      .and(
        type({
          'participants?': type(
            type({
              'device?': type('string').describe(
                'The type of device using which the participant joined the meeting.',
              ),
              'domain?': type('string').describe("Participant's PC domain."),
              'harddisk_id?': type('string').describe("Participant's hard disk ID."),
              'ip_address?': type('string').describe("Participant's IP address."),
              'join_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The time at which participant joined the meeting.'),
              'leave_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The time at which participant left the meeting.'),
              'location?': type('string').describe("Participant's location."),
              'mac_addr?': type('string').describe("Participant's MAC address."),
              'pc_name?': type('string').describe("Participant's PC name."),
              'user_id?': type('string.uuid').describe('Participant ID.'),
              'user_name?': type('string').describe('Participant display name.'),
              'user_qos?': type(
                type({
                  'as_device_from_crc?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe(
                    'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                  ),
                  'as_device_to_crc?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe(
                    'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                  ),
                  'as_input?': type(
                    type({
                      'avg_loss?': type('string').describe(
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      ),
                      'bitrate?': type('string').describe(
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      ),
                      'jitter?': type('string').describe(
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      ),
                      'latency?': type('string').describe(
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      ),
                      'max_loss?': type('string').describe(
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      ),
                    }).describe('Quality of Service object.'),
                  )
                    .and(
                      type({
                        'frame_rate?': type('string').describe(
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        ),
                        'resolution?': type('string').describe(
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                        ),
                      }),
                    )
                    .describe('Quality of service object.'),
                  'as_output?': type(
                    type({
                      'avg_loss?': type('string').describe(
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      ),
                      'bitrate?': type('string').describe(
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      ),
                      'jitter?': type('string').describe(
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      ),
                      'latency?': type('string').describe(
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      ),
                      'max_loss?': type('string').describe(
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      ),
                    }).describe('Quality of Service object.'),
                  )
                    .and(
                      type({
                        'frame_rate?': type('string').describe(
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        ),
                        'resolution?': type('string').describe(
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                        ),
                      }),
                    )
                    .describe('Quality of service object.'),
                  'audio_device_from_crc?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe(
                    'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                  ),
                  'audio_device_to_crc?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe(
                    'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                  ),
                  'audio_input?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe('Quality of Service object.'),
                  'audio_output?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe('Quality of Service object.'),
                  'cpu_usage?': type({
                    'system_max_cpu_usage?': type('string').describe('System Maximum CPU Usage'),
                    'zoom_avg_cpu_usage?': type('string').describe('Zoom Average CPU Usage'),
                    'zoom_max_cpu_usage?': type('string').describe('Zoom Maximum CPU Usage'),
                    'zoom_min_cpu_usage?': type('string').describe('Zoom Minimum CPU Usage'),
                  }),
                  'date_time?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Date-time of QOS'),
                  'video_device_from_crc?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe(
                    'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                  ),
                  'video_device_to_crc?': type({
                    'avg_loss?': type('string').describe(
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    ),
                    'bitrate?': type('string').describe(
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    ),
                    'jitter?': type('string').describe(
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    ),
                    'latency?': type('string').describe(
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    ),
                    'max_loss?': type('string').describe(
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    ),
                  }).describe(
                    'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                  ),
                  'video_input?': type(
                    type({
                      'avg_loss?': type('string').describe(
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      ),
                      'bitrate?': type('string').describe(
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      ),
                      'jitter?': type('string').describe(
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      ),
                      'latency?': type('string').describe(
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      ),
                      'max_loss?': type('string').describe(
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      ),
                    }).describe('Quality of Service object.'),
                  )
                    .and(
                      type({
                        'frame_rate?': type('string').describe(
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        ),
                        'resolution?': type('string').describe(
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                        ),
                      }),
                    )
                    .describe('Quality of service object.'),
                  'video_output?': type(
                    type({
                      'avg_loss?': type('string').describe(
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      ),
                      'bitrate?': type('string').describe(
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      ),
                      'jitter?': type('string').describe(
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      ),
                      'latency?': type('string').describe(
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      ),
                      'max_loss?': type('string').describe(
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      ),
                    }).describe('Quality of Service object.'),
                  )
                    .and(
                      type({
                        'frame_rate?': type('string').describe(
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        ),
                        'resolution?': type('string').describe(
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                        ),
                      }),
                    )
                    .describe('Quality of service object.'),
                }),
              )
                .array()
                .describe('Quality of service provided to the user.'),
              'version?': type('string').describe("Participant's Zoom Client version."),
            }).describe('Participant QOS.'),
          )
            .array()
            .describe('Array of user objects.'),
        }),
      )
      .describe('Participant QOS list.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsWebinarsWebinarIdParticipantsSatisfaction = os
  .route({
    method: 'GET',
    path: '/metrics/webinars/{webinarId}/participants/satisfaction',
    tags: ['Dashboards'],
    summary: 'Get post webinar feedback',
    description:
      'When a Webinar ends, each attendee will be prompted to share their Webinar experience by clicking either thumbs up or thumbs down. Use this API to retrieve the feedback submitted for a specific webinar. Note that this API only works for meetings scheduled after December 20, 2020.\n\n**Prerequisites:**\n* [Feedback to Zoom](https://support.zoom.us/hc/en-us/articles/115005838023) setting must be enabled by the participant prior to the meeting.\n* The user making the API request must be enrolled in a Business or a higher plan.\n\n\n<br> **Scope:** `dashboard_webinars:read:admin`\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>',
    successDescription: '**HTTP Status Code:** `200`<br>\n\n',
  })
  .input(
    type({
      webinarId: type('string'),
      'type?': type("'past' | 'pastOne' | 'live'"),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type({
      'next_page_token?': type('string').describe(
        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      ),
      'page_size?': type('number.integer').describe(
        'The number of records returned within a single API call.',
      ),
      'participants?': type(
        type({
          'date_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and time at which the feedback was submitted.'),
          'email?': type('string.email').describe('Email address of the participant.'),
          'quality?': type("'GOOD' | 'NOT GOOD'").describe(
            'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
          ),
          'user_id?': type('string').describe('User ID of the participant.'),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsWebinarsWebinarIdParticipantsSharing = os
  .route({
    method: 'GET',
    path: '/metrics/webinars/{webinarId}/participants/sharing',
    tags: ['Dashboards'],
    summary: 'Get sharing/recording details',
    description:
      'Retrieve the sharing and recording details of participants from live or past webinars. <br><br>\n**Scopes:** `dashboard_webinars:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy` <br>\n**Prerequisites:**<br>\n* Business, Education or API Plan with Webinar add-on.\n\n',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nWebinar participants returned.<br>\nOnly available for paid accounts that have enabled the Dashboard feature.',
  })
  .input(
    type({
      webinarId: type('string'),
      'type?': type("'past' | 'live'"),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_count?': type('number.integer').describe(
          'The number of pages returned for the request made.',
        ),
        'page_size?': type('number.integer <= 300').describe(
          'The number of records returned within a single API call.',
        ),
        'total_records?': type('number.integer').describe(
          'The number of all records available across pages.',
        ),
      }).describe('Pagination object.'),
    ).and(
      type({
        'participants?': type(
          type({
            'details?': type(
              type({
                'content?': type('string').describe('Type of content shared.'),
                'end_time?': type('string').describe('End time of sharing.'),
                'start_time?': type('string').describe('Start time of sharing.'),
              }),
            )
              .array()
              .describe('Array of sharing and recording details.'),
            'id?': type('string').describe(
              'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
            ),
            'user_id?': type('string').describe(
              'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
            ),
            'user_name?': type('string').describe('Participant display name.'),
          }),
        )
          .array()
          .describe('Array of participants.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsWebinarsWebinarIdParticipantsParticipantIdQos = os
  .route({
    method: 'GET',
    path: '/metrics/webinars/{webinarId}/participants/{participantId}/qos',
    tags: ['Dashboards'],
    summary: 'Get webinar participant QoS',
    description:
      'Retrieve details on the quality of service that participants from live or past webinars recieved.<br>This data indicates the connection quality for sending/receiving video, audio, and shared content. If nothing is being sent or received at that time, no information will be shown in the fields.<br>\n**Scopes:** `dashboard_webinars:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy` <br>\n**Prerequisites:** <br>\n* Business, Education or API Plan with Zoom Rooms set up.\n',
    successDescription: '**HTTP Status Code:** `200`<br>\nWebinar participant QOS returned.',
  })
  .input(
    type({
      webinarId: type('string'),
      participantId: type('string'),
      'type?': type("'past' | 'live'"),
    }),
  )
  .output(
    type({
      'device?': type('string').describe(
        'The type of device using which the participant joined the meeting.',
      ),
      'domain?': type('string').describe("Participant's PC domain."),
      'harddisk_id?': type('string').describe("Participant's hard disk ID."),
      'ip_address?': type('string').describe("Participant's IP address."),
      'join_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which participant joined the meeting.'),
      'leave_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which participant left the meeting.'),
      'location?': type('string').describe("Participant's location."),
      'mac_addr?': type('string').describe("Participant's MAC address."),
      'pc_name?': type('string').describe("Participant's PC name."),
      'user_id?': type('string.uuid').describe('Participant ID.'),
      'user_name?': type('string').describe('Participant display name.'),
      'user_qos?': type(
        type({
          'as_device_from_crc?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe(
            'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
          ),
          'as_device_to_crc?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe(
            'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
          ),
          'as_input?': type(
            type({
              'avg_loss?': type('string').describe(
                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              ),
              'bitrate?': type('string').describe(
                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              ),
              'jitter?': type('string').describe(
                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              ),
              'latency?': type('string').describe(
                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              ),
              'max_loss?': type('string').describe(
                'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              ),
            }).describe('Quality of Service object.'),
          )
            .and(
              type({
                'frame_rate?': type('string').describe(
                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                ),
                'resolution?': type('string').describe(
                  'The number of pixels in each dimension that can be displayed by your video camera.',
                ),
              }),
            )
            .describe('Quality of service object.'),
          'as_output?': type(
            type({
              'avg_loss?': type('string').describe(
                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              ),
              'bitrate?': type('string').describe(
                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              ),
              'jitter?': type('string').describe(
                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              ),
              'latency?': type('string').describe(
                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              ),
              'max_loss?': type('string').describe(
                'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              ),
            }).describe('Quality of Service object.'),
          )
            .and(
              type({
                'frame_rate?': type('string').describe(
                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                ),
                'resolution?': type('string').describe(
                  'The number of pixels in each dimension that can be displayed by your video camera.',
                ),
              }),
            )
            .describe('Quality of service object.'),
          'audio_device_from_crc?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe(
            'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
          ),
          'audio_device_to_crc?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe(
            'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
          ),
          'audio_input?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe('Quality of Service object.'),
          'audio_output?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe('Quality of Service object.'),
          'cpu_usage?': type({
            'system_max_cpu_usage?': type('string').describe('System Maximum CPU Usage'),
            'zoom_avg_cpu_usage?': type('string').describe('Zoom Average CPU Usage'),
            'zoom_max_cpu_usage?': type('string').describe('Zoom Maximum CPU Usage'),
            'zoom_min_cpu_usage?': type('string').describe('Zoom Minimum CPU Usage'),
          }),
          'date_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date-time of QOS'),
          'video_device_from_crc?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe(
            'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
          ),
          'video_device_to_crc?': type({
            'avg_loss?': type('string').describe(
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
            ),
            'bitrate?': type('string').describe(
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
            ),
            'jitter?': type('string').describe(
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
            ),
            'latency?': type('string').describe(
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
            ),
            'max_loss?': type('string').describe(
              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
            ),
          }).describe(
            'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
          ),
          'video_input?': type(
            type({
              'avg_loss?': type('string').describe(
                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              ),
              'bitrate?': type('string').describe(
                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              ),
              'jitter?': type('string').describe(
                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              ),
              'latency?': type('string').describe(
                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              ),
              'max_loss?': type('string').describe(
                'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              ),
            }).describe('Quality of Service object.'),
          )
            .and(
              type({
                'frame_rate?': type('string').describe(
                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                ),
                'resolution?': type('string').describe(
                  'The number of pixels in each dimension that can be displayed by your video camera.',
                ),
              }),
            )
            .describe('Quality of service object.'),
          'video_output?': type(
            type({
              'avg_loss?': type('string').describe(
                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              ),
              'bitrate?': type('string').describe(
                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              ),
              'jitter?': type('string').describe(
                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              ),
              'latency?': type('string').describe(
                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              ),
              'max_loss?': type('string').describe(
                'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              ),
            }).describe('Quality of Service object.'),
          )
            .and(
              type({
                'frame_rate?': type('string').describe(
                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                ),
                'resolution?': type('string').describe(
                  'The number of pixels in each dimension that can be displayed by your video camera.',
                ),
              }),
            )
            .describe('Quality of service object.'),
        }),
      )
        .array()
        .describe('Quality of service provided to the user.'),
      'version?': type('string').describe("Participant's Zoom Client version."),
    }).describe('Participant QOS.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsZoomrooms = os
  .route({
    method: 'GET',
    path: '/metrics/zoomrooms',
    tags: ['Dashboards'],
    summary: 'List Zoom Rooms',
    description:
      'List information on all Zoom Rooms in an account.<br><br>\n**Scopes:** `dashboard_zr:read:admin`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Resource-intensive`<br>\n **Prerequisites:**<br>\n* Business, Education or API Plan with Zoom Rooms set up.\n\n\n',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nList of Zoom rooms returned.<br>\nOnly available for paid accounts that have enabled the Dashboard feature.',
  })
  .input(
    type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'page_number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'next_page_token?': 'string',
        'page_count?': type('number.integer').describe(
          'The number of pages returned for the request made.',
        ),
        'page_number?': type('number.integer').describe('The page number of the current results.'),
        'page_size?': type('number.integer <= 300').describe(
          'The number of records returned with a single API call.',
        ),
        'total_records?': type('number.integer').describe(
          'The total number of all the records available across pages.',
        ),
      }).describe('Pagination Object.'),
    )
      .and(
        type({
          'zoom_rooms?': type(
            type({
              'account_type?': type('string').describe('Zoom room email type.'),
              'calender_name?': type('string').describe('Zoom calendar name.'),
              'camera?': type('string').describe('Zoom room camera.'),
              'device_ip?': type('string').describe('Zoom room device IP.'),
              'email?': type('string').describe('Zoom room email.'),
              'health?': 'string',
              'id?': type('string').describe('Zoom room ID.'),
              'issues?': type('string[]').describe('Zoom Room issues.'),
              'last_start_time?': type('string').describe('Zoom room last start time.'),
              'location?': type('string').describe('Zoom room location.'),
              'microphone?': type('string').describe('Zoom room microphone.'),
              'room_name?': type('string').describe('Zoom room name.'),
              'speaker?': type('string').describe('Zoom room speaker.'),
              'status?': type('string').describe('Zoom room status.'),
            }).describe('Zoom room.'),
          )
            .array()
            .describe('Array of Zoom Rooms'),
        }),
      )
      .describe('Zoom Room List'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsZoomroomsIssues = os
  .route({
    method: 'GET',
    path: '/metrics/zoomrooms/issues',
    tags: ['Dashboards'],
    summary: 'Get top 25 issues of Zoom Rooms',
    description:
      'Get top 25 issues of Zoom Rooms.<br>\n**Scopes:** `dashboard_zr:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n **Prerequisites:**<br>\n* Business, Education or API Plan with Zoom Rooms set up.\n\n',
    successDescription: '**HTTP Status Code:** `200`<br>\nZoom Room Issue details returned',
  })
  .input(
    type({
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
  .output(
    type(
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Start date for this report'),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('End date for this report'),
        'total_records?': type('number.integer').describe(
          'The number of all records available across pages',
        ),
      }),
    ).and(
      type({
        'issues?': type(
          type({
            'issue_name?': type('string').describe(
              'Issue Name.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
            ),
            'zoom_rooms_count?': type('number.integer').describe('Zoom Room Count of Issue'),
          }),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsZoomroomsZoomroomId = os
  .route({
    method: 'GET',
    path: '/metrics/zoomrooms/{zoomroomId}',
    tags: ['Dashboards'],
    summary: 'Get Zoom Rooms details',
    description:
      'The Zoom Rooms dashboard metrics lets you know the type of configuration a Zoom room has and details on the meetings held in that room. \n\nUse this API to retrieve information on a specific room.<br><br>\n**Scopes:** `dashboard_zr:read:admin`<br> <br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`**Prerequisites:**<br>\n* Business, Education or API Plan with Zoom Rooms set up.\n',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nZoom room returned.<br>\nOnly available for paid accounts that have enabled the Dashboard feature.',
  })
  .input(
    type({
      zoomroomId: type('string'),
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'account_type?': type('string').describe('Zoom room email type.'),
        'calender_name?': type('string').describe('Zoom calendar name.'),
        'camera?': type('string').describe('Zoom room camera.'),
        'device_ip?': type('string').describe('Zoom room device IP.'),
        'email?': type('string').describe('Zoom room email.'),
        'health?': type('string').describe('Health of the Zoom Room.'),
        'id?': type('string').describe('Zoom room ID.'),
        'issues?': type('string[]').describe('Issues encountered by the Zoom Room.'),
        'last_start_time?': type('string').describe('Zoom room last start time.'),
        'location?': type('string').describe('Zoom room location.'),
        'microphone?': type('string').describe('Zoom room microphone.'),
        'room_name?': type('string').describe('Zoom room name.'),
        'speaker?': type('string').describe('Zoom room speaker.'),
        'status?': type('string').describe('Zoom room status.'),
      }).describe('Zoom room.'),
    ).and(
      type({
        'live_meeting?': type({
          'custom_keys?': type(
            type(
              type({
                'key?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                  )
                  .describe('Custom key associated with the meetinh.'),
                'value?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                  )
                  .describe('Value of the custom key associated with the meeting.'),
              }),
            ).array(),
          )
            .and(type('unknown[] <= 10'))
            .describe('Custom keys and values assigned to the meeting.'),
          'dept?': type('string').describe('Department of the host.'),
          'duration?': type('string').describe('Meeting duration.'),
          'email?': type('string').describe('Email address of the host.'),
          'end_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Meeting end time.'),
          'has_3rd_party_audio?': type('boolean').describe(
            'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
          ),
          'has_pstn?': type('boolean').describe(
            'Indicates whether or not the PSTN was used in the meeting.',
          ),
          'has_recording?': type('boolean').describe(
            'Indicates whether or not the recording feature was used in the meeting. ',
          ),
          'has_screen_share?': type('boolean').describe(
            'Indicates whether or not screenshare feature was used in the meeting.',
          ),
          'has_sip?': type('boolean').describe(
            'Indicates whether or not someone joined the meeting using SIP.',
          ),
          'has_video?': type('boolean').describe(
            'Indicates whether or not video was used in the meeting.',
          ),
          'has_voip?': type('boolean').describe(
            'Indicates whether or not VoIP was used in the meeting.',
          ),
          'host?': type('string').describe('Host display name.'),
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
            ),
          'in_room_participants?': type('number.integer').describe(
            'The number of Zoom Room participants in the meeting.',
          ),
          'participants?': type('number.integer').describe('Meeting participant count.'),
          'start_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Meeting start time.'),
          'topic?': type('string').describe('Meeting topic.'),
          'user_type?': type('string').describe('License type of the user.'),
          'uuid?': type('string.uuid').describe(
            "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
          ),
        }).describe('Meeting metric details.'),
        'past_meetings?': type(
          type(
            type({
              'from?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe("Start date for this report in 'yyyy-mm-dd' format."),
              'to?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe("End date for this report in 'yyyy-mm-dd' format."),
            }),
          ).and(
            type({
              'next_page_token?': type('string').describe(
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
              ),
              'page_count?': type('number.integer').describe(
                'The number of pages returned for the request made.',
              ),
              'page_size?': type('number.integer <= 300').describe(
                'The number of records returned within a single API call.',
              ),
              'total_records?': type('number.integer').describe(
                'The number of all records available across pages.',
              ),
            }).describe('Pagination object.'),
          ),
        ).and(
          type({
            'meetings?': type(
              type({
                'custom_keys?': type(
                  type(
                    type({
                      'key?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                        )
                        .describe('Custom key associated with the meetinh.'),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                        )
                        .describe('Value of the custom key associated with the meeting.'),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] <= 10'))
                  .describe('Custom keys and values assigned to the meeting.'),
                'dept?': type('string').describe('Department of the host.'),
                'duration?': type('string').describe('Meeting duration.'),
                'email?': type('string').describe('Email address of the host.'),
                'end_time?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Meeting end time.'),
                'has_3rd_party_audio?': type('boolean').describe(
                  'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                ),
                'has_pstn?': type('boolean').describe(
                  'Indicates whether or not the PSTN was used in the meeting.',
                ),
                'has_recording?': type('boolean').describe(
                  'Indicates whether or not the recording feature was used in the meeting. ',
                ),
                'has_screen_share?': type('boolean').describe(
                  'Indicates whether or not screenshare feature was used in the meeting.',
                ),
                'has_sip?': type('boolean').describe(
                  'Indicates whether or not someone joined the meeting using SIP.',
                ),
                'has_video?': type('boolean').describe(
                  'Indicates whether or not video was used in the meeting.',
                ),
                'has_voip?': type('boolean').describe(
                  'Indicates whether or not VoIP was used in the meeting.',
                ),
                'host?': type('string').describe('Host display name.'),
                'id?': type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe(
                    '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                  ),
                'in_room_participants?': type('number.integer').describe(
                  'The number of Zoom Room participants in the meeting.',
                ),
                'participants?': type('number.integer').describe('Meeting participant count.'),
                'start_time?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Meeting start time.'),
                'topic?': type('string').describe('Meeting topic.'),
                'user_type?': type('string').describe('License type of the user.'),
                'uuid?': type('string.uuid').describe(
                  "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                ),
              }).describe('Meeting metric details.'),
            )
              .array()
              .describe('Array of meeting objects.'),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
