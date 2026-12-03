import { os } from '@orpc/server'
import * as z from 'zod'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'List users',
    description:
      'A Zoom account can have one or more users. Use this API to list users on your account.<br><br>\n**Scopes:** `user:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription: '**HTTP Status Code:** `200`<br>\nUser list returned.',
  })
  .input(
    z.object({
      status: z.enum(['active', 'inactive', 'pending']).default('active').exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      role_id: z.string().exactOptional(),
      page_number: z.string().exactOptional(),
      include_fields: z.string().exactOptional(),
      next_page_token: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      next_page_token: z
        .string()
        .meta({
          description:
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        })
        .exactOptional(),
      page_count: z
        .int()
        .meta({ description: 'The number of pages returned for the request made.' })
        .exactOptional(),
      page_number: z
        .int()
        .default(1)
        .meta({ description: 'The page number of the current results.' })
        .exactOptional(),
      page_size: z
        .int()
        .max(300)
        .default(30)
        .meta({ description: 'The number of records returned within a single API call.' })
        .exactOptional(),
      total_records: z
        .int()
        .meta({ description: 'The total number of all the records available across pages.' })
        .exactOptional(),
      users: z
        .array(
          z.object({
            created_at: z.iso
              .datetime({ offset: true })
              .meta({ description: "The time when user's account was created." })
              .exactOptional(),
            custom_attributes: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({ description: 'Unique identifier of the custom attribute.' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Name of the custom attribute.' })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ description: 'Value of the custom attribute.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'Custom attributes. This field is only returned if users have been assigned custom attributes and if you provided `custom_attributes` as the value of `include_fields` query parameter in the API request.',
              })
              .exactOptional(),
            dept: z
              .string()
              .meta({ description: 'Department, if provided by the user.' })
              .exactOptional(),
            email: z
              .string()
              .default('john.doe@gmail.com')
              .meta({ description: "User's email address." }),
            first_name: z
              .string()
              .max(64)
              .meta({ description: "User's first name." })
              .exactOptional(),
            group_ids: z
              .array(z.string())
              .meta({ description: 'IDs of groups where the user is a member.' })
              .exactOptional(),
            host_key: z
              .string()
              .meta({
                description:
                  'The [host key](https://support.zoom.us/hc/en-us/articles/205172555-Using-your-host-key) of the user. This field is only returned if users have been assigned a host key and if you provided `host_key` as the value of `include_fields` query parameter in the API request.',
              })
              .exactOptional(),
            id: z.string().meta({ description: 'User ID.' }).exactOptional(),
            im_group_ids: z
              .array(z.string())
              .meta({ description: 'IDs of IM directory groups where the user is a member.' })
              .exactOptional(),
            last_client_version: z
              .string()
              .meta({ description: 'The last client version that user used to login.' })
              .exactOptional(),
            last_login_time: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  "User's last login time. There is a three-days buffer period for this field. For example, if user first logged in on 2020-01-01 and then logged out and logged in on 2020-01-02, the value of this field will still reflect the login time of 2020-01-01. However, if the user logs in on 2020-01-04, the value of this field will reflect the corresponding login time since it exceeds the three-day buffer period.",
              })
              .exactOptional(),
            last_name: z
              .string()
              .max(64)
              .meta({ description: "User's last name." })
              .exactOptional(),
            plan_united_type: z
              .string()
              .meta({
                description:
                  'This field is returned if the user is enrolled in the [Zoom United](https://zoom.us/pricing/zoom-bundles) plan.',
              })
              .exactOptional(),
            pmi: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Personal meeting ID of the user.' })
              .exactOptional(),
            role_id: z
              .string()
              .meta({
                description:
                  'Unique identifier of the [role](https://marketplace.zoom.us/docs/api-reference/zoom-api/roles/roles) assigned to the user.',
              })
              .exactOptional(),
            status: z
              .string()
              .meta({ description: "User's status", examples: ['active'] })
              .exactOptional(),
            timezone: z
              .string()
              .meta({ description: 'The time zone of the user.' })
              .exactOptional(),
            type: z
              .int()
              .meta({
                description:
                  "User's plan type.<br>\n`1` - Basic.<br>\n`2` - Licensed.<br>\n`3` - On-prem.<br>\n`99` - None (this can only be set with `ssoCreate`).\n",
                examples: [1],
              }),
            verified: z
              .int()
              .meta({
                description:
                  "Display whether the user's email address for the Zoom account is verified or not. <br>\n`1` - Verified user email.<br>\n`0` - User's email not verified.",
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of user objects.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['Users'],
    summary: 'Create users',
    description:
      'A Zoom account can have one or more users. Use this API to add a new user to your account.<br><br>\n**Prerequisites:**<br>\n* Pro or higher plan<br><br>\n**Scopes:** `user:write:admin` `user:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201`<br>\nUser created.',
  })
  .input(
    z.object({
      action: z
        .enum(['create', 'autoCreate', 'custCreate', 'ssoCreate'])
        .meta({
          description:
            'Specify how to create the new user: <br>`create` - User will get an email sent from Zoom. There is a confirmation link in this email. The user will then need to use the link to activate their Zoom account. The user can then set or change their password.<br>`autoCreate` - This action is provided for the enterprise customer who has a managed domain. This feature is disabled by default because of the security risk involved in creating a user who does not belong to your domain.<br>`custCreate` - Users created via this option do not have passwords and will not have the ability to log into the Zoom Web Portal or the Zoom Client. These users can still host and join meetings using the `start_url` and `join_url` respectively. To use this option, you must contact the ISV Platform Sales team at isv@zoom.us.<br>`ssoCreate` - This action is provided for the enabled “Pre-provisioning SSO User” option. A user created in this way has no password. If not a basic user, a personal vanity URL using the user name (no domain) of the provisioning email will be generated. If the user name or PMI is invalid or occupied, it will use a random number or random personal vanity URL.',
        }),
      user_info: z
        .object({
          email: z.string().max(128).meta({ description: 'User email address.' }),
          first_name: z
            .string()
            .max(64)
            .meta({ description: "User's first name: cannot contain more than 5 Chinese words." })
            .exactOptional(),
          last_name: z
            .string()
            .max(64)
            .meta({ description: "User's last name: cannot contain more than 5 Chinese words." })
            .exactOptional(),
          password: z
            .string()
            .min(8)
            .max(32)
            .meta({
              description:
                "User password. Only used for the \"autoCreate\" function. The password has to have a minimum of 8 characters and maximum of 32 characters. By default (basic requirement), password must have at least one letter (a, b, c..), at least one number (1, 2, 3...) and include both uppercase and lowercase letters. It should not contain only one identical character repeatedly ('11111111' or 'aaaaaaaa') and it cannot contain consecutive characters ('12345678' or 'abcdefgh').\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
            })
            .exactOptional(),
          type: z
            .union([z.literal(1), z.literal(2), z.literal(3), z.literal(99)])
            .meta({
              description:
                'User type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
            }),
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      email: z.string().meta({ description: 'User email address.' }).exactOptional(),
      first_name: z.string().max(64).meta({ description: "User's first name." }).exactOptional(),
      id: z.string().meta({ description: 'User ID.' }).exactOptional(),
      last_name: z.string().max(64).meta({ description: "User's last name." }).exactOptional(),
      type: z
        .union([z.literal(1), z.literal(2), z.literal(3), z.literal(99)])
        .meta({
          description:
            'User type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).\n',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersEmail = os
  .route({
    method: 'GET',
    path: '/users/email',
    tags: ['Users'],
    summary: 'Check a user email',
    description:
      'Verify if a user\'s email is registered with Zoom.<br><br>\n\n<b>Note: </b>You can successfully check if a user is a registered Zoom user only if the user **signed up for Zoom via email and is within your account.** If you provide an email address of a user who is not in your account, the value of "existed_email" parameter will be "false" irrespective of whether or not the user is registered with Zoom. The response of this API call will not include users who joined Zoom using options such as "Sign in with SSO", "Sign in with Google" or "Sign in with Facebook" even if they are in the same account as yours.\n\n**Scopes:** `user:read:admin` `user:read`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
    successDescription: '**HTTP Status Code:** `200`<br>\nSuccess.',
  })
  .input(z.object({ email: z.string() }))
  .output(
    z.object({
      existed_email: z
        .boolean()
        .meta({ description: 'Indicates whether or not the email already exists in Zoom.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeZak = os
  .route({
    method: 'GET',
    path: '/users/me/zak',
    tags: ['Users'],
    summary: "Get user's ZAK",
    description:
      'Get User’s Zoom Access Token (ZAK). You can use a ZAK to enable a non-login user to join a meeting on your app. Non-login users do not need to enter their username and password to join meetings.\n\n**Scope:** `user_zak:read`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
  })
  .output(z.object({ token: z.string().meta({ description: "The user's ZAK." }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersVanityName = os
  .route({
    method: 'GET',
    path: '/users/vanity_name',
    tags: ['Users'],
    summary: "Check a user's PM room",
    description:
      'A personal meeting room is a virtual meeting room that can be permanently assigned to a user.\nUse this API to check if a personal meeting room with the given name exists or not.<br><br>\n**Scopes:** `user:read:admin` `user:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` ',
    successDescription: '**HTTP Status Code:** `200`<br>\nSuccess.',
  })
  .input(z.object({ vanity_name: z.string() }))
  .output(
    z.object({
      existed: z
        .boolean()
        .meta({
          description:
            'If `true`, it indicates that the personal meeting room with the given name exists.<br> `false` - The room name does not exist.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{userId}',
    tags: ['Users'],
    summary: 'Get a user',
    description:
      'A Zoom account can have one or more users. Use this API to view information of a specific user on a Zoom account.<br><br>\n**Scopes:** `user:read:admin` `user:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` \n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b>If a user\'s status is pending, only `id` and `created_at` fields will be returned. The value of `created_at` will be the time at which the API call was made until the user activates their account.</p>',
    successDescription: '**HTTP Status Code:** `200` **OK**<br>\nUser object returned.',
  })
  .input(
    z.object({
      userId: z.string(),
      login_type: z.enum(['0', '1', '99', '100', '101']).exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.intersection(
        z.object({ id: z.string().meta({ description: 'User ID.' }).exactOptional() }),
        z
          .object({
            created_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'User create time.' })
              .exactOptional(),
            dept: z.string().meta({ description: 'Department.' }).exactOptional(),
            email: z
              .string()
              .default('john.doe@email.com')
              .meta({ description: "User's email address." }),
            first_name: z
              .string()
              .max(64)
              .meta({ description: "User's first name." })
              .exactOptional(),
            last_client_version: z
              .string()
              .meta({ description: 'User last login client version.' })
              .exactOptional(),
            last_login_time: z.iso
              .datetime({ offset: true })
              .meta({ description: 'User last login time.' })
              .exactOptional(),
            last_name: z
              .string()
              .max(64)
              .meta({ description: "User's last name." })
              .exactOptional(),
            pmi: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Personal meeting ID.' })
              .exactOptional(),
            role_name: z
              .string()
              .meta({
                description:
                  "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
              })
              .exactOptional(),
            timezone: z
              .string()
              .meta({ description: 'The time zone of the user.' })
              .exactOptional(),
            type: z
              .union([z.literal(1), z.literal(2), z.literal(3), z.literal(99)])
              .meta({
                description:
                  "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
              }),
            use_pmi: z
              .boolean()
              .default(false)
              .meta({ description: 'Use Personal Meeting ID for instant meetings.' })
              .exactOptional(),
          })
          .meta({ description: 'The user object represents a specific user on Zoom.' }),
      ),
      z.object({
        account_id: z.string().meta({ description: "User's account ID." }).exactOptional(),
        cms_user_id: z
          .string()
          .meta({ description: 'CMS ID of user, only enabled for Kaltura integration.' })
          .exactOptional(),
        company: z.string().meta({ description: "User's company." }).exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The date and time at which this user was created.' })
          .exactOptional(),
        custom_attributes: z
          .object({
            key: z
              .string()
              .meta({ description: 'Identifier for the custom attribute.' })
              .exactOptional(),
            name: z.string().meta({ description: 'Name of the custom attribute.' }).exactOptional(),
            value: z
              .string()
              .meta({ description: 'Value of the custom attribute.' })
              .exactOptional(),
          })
          .meta({ description: 'Custom attribute(s) that have been assigned to the user.' })
          .exactOptional(),
        group_ids: z
          .array(z.string())
          .meta({ description: 'IDs of the web groups user belongs to. ' })
          .exactOptional(),
        host_key: z.string().meta({ description: "User's host key." }).exactOptional(),
        im_group_ids: z
          .array(z.string())
          .meta({ description: 'IM IDs of the groups user belongs to.' })
          .exactOptional(),
        jid: z.string().exactOptional(),
        job_title: z.string().meta({ description: "User's job title." }).exactOptional(),
        language: z
          .string()
          .meta({ description: 'Default language for the Zoom Web Portal.' })
          .exactOptional(),
        location: z.string().meta({ description: "User's location." }).exactOptional(),
        login_type: z
          .union([z.literal(0), z.literal(1), z.literal(99), z.literal(100), z.literal(101)])
          .meta({
            description:
              'Login type. \n\n`0` : Facebook\n\n`1` : Google\n\n`99` : API\n\n`100` : ZOOM\n\n`101` : SSO',
          })
          .exactOptional(),
        manager: z.email().meta({ description: 'The manager for the user.' }).exactOptional(),
        personal_meeting_url: z
          .string()
          .meta({ description: "User's personal meeting url." })
          .exactOptional(),
        phone_country: z
          .string()
          .meta({
            description:
              "**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead of this field. <br> User's country for Company Phone Number.",
          })
          .exactOptional(),
        phone_number: z
          .string()
          .meta({
            description:
              "**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead of this field. <br> User's phone number.",
          })
          .exactOptional(),
        phone_numbers: z
          .object({
            code: z
              .string()
              .meta({
                description:
                  'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
              })
              .exactOptional(),
            country: z
              .string()
              .meta({
                description:
                  '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
              })
              .exactOptional(),
            number: z.string().meta({ description: 'Phone number of the user.' }).exactOptional(),
            verified: z
              .boolean()
              .meta({
                description: 'Indicates whether the phone number has been verified by Zoom or not.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        pic_url: z
          .string()
          .meta({ description: "The URL for user's profile picture." })
          .exactOptional(),
        plan_united_type: z
          .string()
          .meta({
            description:
              'United plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-united-plans). Only returned if user is enrolled in the Zoom United plan.',
          })
          .exactOptional(),
        role_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the [role](https://marketplace.zoom.us/docs/api-reference/zoom-api/roles/roles) assigned to the user.',
          })
          .exactOptional(),
        status: z
          .enum(['pending', 'active', 'inactive'])
          .meta({ description: "Status of user's account." })
          .exactOptional(),
        use_pmi: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Displays `true` if user has enabled PMI for instant meetinsgs, `false` otherwise.',
          })
          .exactOptional(),
        vanity_url: z
          .string()
          .meta({ description: 'Personal meeting room URL, if the user has one.' })
          .exactOptional(),
        verified: z
          .int()
          .meta({
            description:
              'Displays whether user is verified or not. <br>\n`1` - Account verified.<br>\n`0` - Account not verified.',
          })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}',
    tags: ['Users'],
    summary: 'Delete a user',
    description:
      'Deleting a user permanently removes the user and their data from Zoom. Users can create a new Zoom account using the same email address. An account owner or an account admin can transfer meetings, webinars and cloud recordings to another Zoom user account before deleting.<br><br>\n\nThis API disassociates (unlinks) a user from the associated Zoom account and provides the user their own basic free Zoom account, and the user can purchase their own licenses. You can transfer the user\'s data (meetings, webinars and cloud recordings) to another user before disassociation.<br> To permanently delete a user, specify "delete" as the value of the `action` query parameter.\n**Scopes:** `user:write:admin` `user:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nUser deleted.',
  })
  .input(
    z.object({
      userId: z.string(),
      action: z.enum(['disassociate', 'delete']).default('disassociate').exactOptional(),
      transfer_email: z.string().exactOptional(),
      transfer_meeting: z.stringbool().exactOptional(),
      transfer_webinar: z.stringbool().exactOptional(),
      transfer_recording: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}',
    tags: ['Users'],
    summary: 'Update a user',
    description:
      "Update information on a user's Zoom [profile](https://support.zoom.us/hc/en-us/articles/201363203-My-Profile).<br><br>\n**Scopes:** `user:write:admin` `user:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` <br> \nUser updated.',
  })
  .input(
    z.object({
      userId: z.string(),
      login_type: z.enum(['0', '1', '99', '100', '101']).exactOptional(),
      cms_user_id: z.string().meta({ description: 'Kaltura user ID.' }).exactOptional(),
      company: z.string().max(255).meta({ description: "User's company." }).exactOptional(),
      custom_attributes: z
        .object({
          key: z
            .string()
            .meta({ description: 'Identifier for the custom attribute.' })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of the custom attribute.' }).exactOptional(),
          value: z.string().meta({ description: 'Value of the custom attribute.' }).exactOptional(),
        })
        .meta({ description: 'Custom attribute(s) of the user.' })
        .exactOptional(),
      dept: z
        .string()
        .meta({ description: 'Department for user profile: use for report.' })
        .exactOptional(),
      first_name: z
        .string()
        .max(64)
        .meta({ description: "User's first name. Cannot contain more than 5 Chinese characters." })
        .exactOptional(),
      group_id: z
        .string()
        .meta({
          description:
            'Provide unique identifier of the group that you would like to add a [pending user](https://support.zoom.us/hc/en-us/articles/201363183-Managing-users#h_13c87a2a-ecd6-40ad-be61-a9935e660edb) to. The value of this field can be retrieved from [List Groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.',
        })
        .exactOptional(),
      host_key: z
        .string()
        .min(6)
        .max(10)
        .meta({ description: 'Host key. It should be a 6-10 digit number.' })
        .exactOptional(),
      job_title: z.string().max(128).meta({ description: "User's job title." }).exactOptional(),
      language: z.string().meta({ description: 'language' }).exactOptional(),
      last_name: z
        .string()
        .max(64)
        .meta({ description: "User's last name. Cannot contain more than 5 Chinese characters." })
        .exactOptional(),
      location: z.string().max(256).meta({ description: "User's location." }).exactOptional(),
      manager: z.email().meta({ description: 'The manager for the user.' }).exactOptional(),
      phone_country: z
        .string()
        .meta({
          description:
            '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **country** field of the **phone_numbers** object instead to select the country for the phone number.\n\n\n\n[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `phone_number` field is a Brazil based number, the value of the `phone_country` field should be `BR`.',
        })
        .exactOptional(),
      phone_number: z
        .string()
        .meta({
          description:
            '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead to assign phone number(s) to a user.\n\n\nPhone number of the user. To update a phone number, you must also provide the `phone_country` field.',
        })
        .exactOptional(),
      phone_numbers: z
        .object({
          code: z
            .string()
            .meta({
              description:
                'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
            })
            .exactOptional(),
          country: z
            .string()
            .meta({
              description:
                '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
            })
            .exactOptional(),
          number: z.string().meta({ description: 'Phone number of the user.' }).exactOptional(),
        })
        .exactOptional(),
      pmi: z.int().meta({ description: 'Personal meeting ID: length must be 10.' }).exactOptional(),
      timezone: z
        .string()
        .meta({
          description:
            'The time zone ID for a user profile. For this parameter value please refer to the ID value in the [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list.',
        })
        .exactOptional(),
      type: z
        .union([z.literal(1), z.literal(2), z.literal(3), z.literal(99)])
        .meta({
          description:
            'User types:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
        })
        .exactOptional(),
      use_pmi: z
        .boolean()
        .default(false)
        .meta({ description: 'Use Personal Meeting ID for instant meetings.' })
        .exactOptional(),
      vanity_name: z.string().meta({ description: 'Personal meeting room name.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdAssistants = os
  .route({
    method: 'GET',
    path: '/users/{userId}/assistants',
    tags: ['Users'],
    summary: 'List user assistants',
    description:
      "List a user's assistants.\n\nAssistants are the users to whom the current user has assigned [scheduling privilege](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-Privilege). These assistants can schedule meeting on behalf of the current user as well as manage and act as an alternative host for all meetings if the admin has enabled [Co-host option](https://zoom.us/account/setting) on the account.<br><br>\n**Prerequisites**: <br>\n* Current user as well as the assistant must have Licensed or an On-prem license.\n* Assistants must be under the current user's account.<br>\n**Scopes**: `user:read:admin` `user:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
    successDescription: '**HTTP Status Code:** `200`<br>\nSuccess.',
  })
  .input(z.object({ userId: z.string() }))
  .output(
    z
      .object({
        assistants: z
          .array(
            z.object({
              email: z.string().meta({ description: "Assistant's email address." }).exactOptional(),
              id: z.string().meta({ description: "Assistant's user ID." }).exactOptional(),
            }),
          )
          .meta({ description: "List of User's assistants." })
          .exactOptional(),
      })
      .meta({ description: "List of user's assistants." }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdAssistants = os
  .route({
    method: 'POST',
    path: '/users/{userId}/assistants',
    tags: ['Users'],
    summary: 'Add assistants',
    description:
      "Assistants are the users to whom the current user has assigned [scheduling privilege](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-Privilege). These assistants can schedule meeting on behalf of the current user as well as manage and act as an alternative host for all meetings if the admin has enabled [Co-host option](https://zoom.us/account/setting) on the account.<br>Use this API to assign assistants to a user. <br> In the request body, provide either the User ID or the email address of the user.<br><br>\n**Prerequisite**: \n* The user as well as the assistant must have Licensed or an On-prem license.\n* Assistants must be under the current user's account.<br>\n**Scopes**: `user:write:admin` `user:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n ",
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201`<br>\nAssistant added.',
  })
  .input(
    z.object({
      userId: z.string(),
      assistants: z
        .array(
          z.object({
            email: z.string().meta({ description: "Assistant's email address." }).exactOptional(),
            id: z.string().meta({ description: "Assistant's user ID." }).exactOptional(),
          }),
        )
        .meta({ description: "List of User's assistants." })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      add_at: z.iso.datetime({ offset: true }).exactOptional(),
      ids: z.string().meta({ description: 'User ID.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdAssistants = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}/assistants',
    tags: ['Users'],
    summary: 'Delete user assistants',
    description:
      "Delete all assistants of the current user.<br> Assistants are the users to whom the current user has assigned [scheduling privilege](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-Privilege). These assistants can schedule meeting on behalf of the current user as well as manage and act as an alternative host for all meetings if the admin has enabled [Co-host option](https://zoom.us/account/setting) on the account.<br>\n**Prerequisite**: \n* The user as well as the assistant must have Licensed or an On-prem license.\n* Assistants must be under the current user's account.<br>\n**Scopes**: `user:write:admin` `user:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` **No Content**<br>\nAssistants deleted.',
  })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdAssistantsAssistantId = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}/assistants/{assistantId}',
    tags: ['Users'],
    summary: 'Delete a user assistant',
    description:
      "Delete a specific assistant of a user.\nAssistants are the users to whom the current user has assigned [scheduling privilege](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-Privilege). These assistants can schedule meeting on behalf of the current user as well as manage and act as an alternative host for all meetings if the admin has enabled [Co-host option](https://zoom.us/account/setting) on the account.<br><br>\n**Prerequisites**: \n* The user as well as the assistant must have Licensed or an On-prem license.\n* Assistants must be under the current user's account.<br>\n**Scopes**: `user:write:admin` `user:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` **OK**<br>\nAssistant deleted.',
  })
  .input(z.object({ userId: z.string(), assistantId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdEmail = os
  .route({
    method: 'PUT',
    path: '/users/{userId}/email',
    tags: ['Users'],
    summary: "Update a user's email",
    description:
      "Change a user's [email address](https://support.zoom.us/hc/en-us/articles/201362563-How-Do-I-Change-the-Email-on-My-Account-) on a Zoom account that has managed domain set up.<br>If the Zoom Account in which the user belongs, has multiple [managed domains](https://support.zoom.us/hc/en-us/articles/203395207-What-is-Managed-Domain-), the email to be updated must match one of the managed domains.<br>\n**Scopes:** `user:write:admin` `user:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n>  Note: A user's email address can only be changed for a maximum of 3 times in a day(24 hours).\n**Prerequisite:**<br>\n* Managed domain must be enabled in the account.\n* The new email address should not already exist in Zoom.",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` **No Content**<br>\nEmail updated.',
  })
  .input(
    z.object({
      userId: z.string(),
      email: z
        .email()
        .meta({ description: 'User’s email. The length should be less than 128 characters.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdMeetingTemplates = os
  .route({
    method: 'GET',
    path: '/users/{userId}/meeting_templates',
    tags: ['Meetings'],
    summary: 'List meeting templates',
    description:
      'Use this API to list [meeting templates](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates) that are available to be used by a user.\n\n**Scope:** `meeting:read` or `meeting:read:admin`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n',
    successDescription: '**HTTP Status Code:** `200` **OK** <br>',
  })
  .input(z.object({ userId: z.string() }))
  .output(
    z.object({
      templates: z
        .array(
          z.object({
            id: z
              .string()
              .meta({ description: 'Unique identifier of the template.' })
              .exactOptional(),
            name: z.string().meta({ description: 'Name of the template.' }).exactOptional(),
            type: z
              .int()
              .meta({
                description:
                  'Type of the template. The value of this field can be one of the following:<br>\n`1`: meeting template <br>\n`2`: admin meeting template',
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      total_records: z
        .int()
        .meta({ description: 'Total records found for this request.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdMeetings = os
  .route({
    method: 'GET',
    path: '/users/{userId}/meetings',
    tags: ['Meetings'],
    summary: 'List meetings',
    description:
      'List all the meetings that were scheduled for a user (meeting host). This API only supports scheduled meetings and thus, details on instant meetings are not returned via this API.<br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription: '**HTTP Status Code:** `200`<br>\nList of meeting objects returned.',
  })
  .input(
    z.object({
      userId: z.string(),
      type: z.enum(['scheduled', 'live', 'upcoming']).default('live').exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
      page_number: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        z
          .object({
            next_page_token: z
              .string()
              .meta({
                description:
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
              })
              .exactOptional(),
            page_count: z
              .int()
              .meta({ description: 'The number of pages returned for the request made.' })
              .exactOptional(),
            page_number: z
              .int()
              .default(1)
              .meta({ description: 'The page number of the current results.' })
              .exactOptional(),
            page_size: z
              .int()
              .max(300)
              .default(30)
              .meta({ description: 'The number of records returned with a single API call.' })
              .exactOptional(),
            total_records: z
              .int()
              .meta({ description: 'The total number of all the records available across pages.' })
              .exactOptional(),
          })
          .meta({ description: 'Pagination Object.' }),
        z.object({
          meetings: z
            .array(
              z.object({
                agenda: z
                  .string()
                  .meta({
                    description:
                      'Meeting description. The length of agenda gets truncated to 250 characters when you list all meetings for a user. To view the complete agenda of a meeting, retrieve details for a single meeting [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting).',
                  })
                  .exactOptional(),
                created_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Time of creation. ' })
                  .exactOptional(),
                duration: z.int().meta({ description: 'Meeting duration.' }).exactOptional(),
                host_id: z
                  .string()
                  .meta({ description: 'ID of the user who is set as the host of the meeting.' })
                  .exactOptional(),
                id: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'Meeting ID - also known as the meeting number in long (int64) format.',
                  })
                  .exactOptional(),
                join_url: z
                  .string()
                  .meta({ description: 'URL using which participants can join a meeting.' })
                  .exactOptional(),
                pmi: z
                  .string()
                  .meta({
                    description:
                      '[Personal meeting ID](https://support.zoom.us/hc/en-us/articles/201362843-What-is-Personal-Meeting-ID-PMI-and-Personal-Link-). This field is only returned if PMI was used to schedule the meeting.',
                  })
                  .exactOptional(),
                start_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Meeting start time.' })
                  .exactOptional(),
                timezone: z
                  .string()
                  .meta({ description: 'Timezone to format the meeting start time. ' })
                  .exactOptional(),
                topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
                type: z
                  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
                  .meta({
                    description:
                      'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                  })
                  .exactOptional(),
                uuid: z
                  .string()
                  .meta({
                    description:
                      'Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'List of Meeting objects.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of meetings.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdMeetings = os
  .route({
    method: 'POST',
    path: '/users/{userId}/meetings',
    tags: ['Meetings'],
    summary: 'Create a meeting',
    description:
      '[Create a meeting](https://support.zoom.us/hc/en-us/articles/201362413-Scheduling-meetings) for a user. <br>This API has a daily rate limit of 100 requests per day. Therefore, only 100 **Create a Meeting** API requests are permitted within a 24 hour window for a user.<br>\n\n<aside>The <code>start_url</code> of a meeting is a URL using which a host or an alternative host can start a meeting. The expiration time for the <code>start_url</code> field is two hours for all regular users. \n\t\nFor custCreate meeting hosts( i.e., users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API), the expiration time of the <code>start_url</code> field is 90 days from the generation of the <code>start_url</code>.\n\t\nFor security reasons, the recommended way to retrieve the updated value for the <code>start_url</code> field programmatically (after expiry) is by calling the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and referring to the value of the <code>start_url</code> field in the response.</aside><br><br>\nScopes: `meeting:write:admin` `meeting:write`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201`<br>\nMeeting created.',
  })
  .input(
    z.object({
      userId: z.string(),
      agenda: z.string().max(2000).meta({ description: 'Meeting description.' }).exactOptional(),
      duration: z
        .int()
        .meta({ description: 'Meeting duration (minutes). Used for scheduled meetings only.' })
        .exactOptional(),
      password: z
        .string()
        .max(10)
        .meta({
          description:
            'Passcode to join the meeting. By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
        })
        .exactOptional(),
      recurrence: z
        .object({
          end_date_time: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            })
            .exactOptional(),
          end_times: z
            .int()
            .max(365)
            .default(1)
            .meta({
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
            })
            .exactOptional(),
          monthly_day: z
            .int()
            .default(1)
            .meta({
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
            })
            .exactOptional(),
          monthly_week: z
            .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
            .meta({
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
            })
            .exactOptional(),
          monthly_week_day: z
            .union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
            ])
            .meta({
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
            })
            .exactOptional(),
          repeat_interval: z
            .int()
            .meta({
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            })
            .exactOptional(),
          type: z
            .union([z.literal(1), z.literal(2), z.literal(3)])
            .meta({
              description:
                'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            }),
          weekly_days: z
            .enum(['1', '2', '3', '4', '5', '6', '7'])
            .default('1')
            .meta({
              description:
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        })
        .exactOptional(),
      schedule_for: z
        .string()
        .meta({
          description:
            'If you would like to schedule this meeting for someone else in your account, provide the Zoom user id or email address of the user here.',
        })
        .exactOptional(),
      settings: z
        .object({
          additional_data_center_regions: z
            .array(z.string())
            .meta({
              description:
                'Enable additional [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) for this meeting. Provide the value in the form of array of country code(s) for the countries which are available as data center regions in the [account settings](https://zoom.us/account/setting) but have been opt out of in the user settings. For instance, let\'s say that in your account settings, the data center regions that have been selected are Europe, Honkong, Australia, India, Latin America, Japan, China, United States,and Canada. The complete list of available data center regions for your account is: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]. In [user settings](https://zoom.us/profile/setting), you have opted out of India(IN) and Japan(TY) for meeting and webinar traffic routing. If you would like, you can still include India and Japan as additional data centers for this meeting using this field. To include India and Japan as additional data center regions, you would provide ["IN", "TY"] as the value.',
            })
            .exactOptional(),
          allow_multiple_devices: z
            .boolean()
            .meta({
              description:
                'If set to `true`, attendees will be allowed to join a meeting from multiple devices.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
            })
            .exactOptional(),
          alternative_hosts: z
            .string()
            .meta({
              description:
                "Alternative host's emails or IDs: multiple values separated by a comma.",
            })
            .exactOptional(),
          alternative_hosts_email_notification: z
            .boolean()
            .default(true)
            .meta({
              description:
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
            })
            .exactOptional(),
          approval_type: z
            .union([z.literal(0), z.literal(1), z.literal(2)])
            .default(2)
            .meta({
              description:
                'The default value is `2`. To enable registration required, set the approval type to `0` or `1`. Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
            })
            .exactOptional(),
          approved_or_denied_countries_or_regions: z
            .object({
              approved_list: z
                .array(z.string())
                .meta({
                  description:
                    'List of countries/regions from where participants can join this meeting. ',
                })
                .exactOptional(),
              denied_list: z
                .array(z.string())
                .meta({
                  description:
                    'List of countries/regions from where participants can not join this meeting. ',
                })
                .exactOptional(),
              enable: z
                .boolean()
                .meta({
                  description:
                    '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                })
                .exactOptional(),
              method: z
                .enum(['approve', 'deny'])
                .meta({
                  description:
                    'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Approve or block users from specific regions/countries from joining this meeting. \n',
            })
            .exactOptional(),
          audio: z
            .enum(['both', 'telephony', 'voip'])
            .default('both')
            .meta({
              description:
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
            })
            .exactOptional(),
          authentication_domains: z
            .string()
            .meta({
              description:
                'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the meeting. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
            })
            .exactOptional(),
          authentication_option: z
            .string()
            .meta({
              description:
                'Specify the authentication type for users to join a meeting with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
            })
            .exactOptional(),
          auto_recording: z
            .enum(['local', 'cloud', 'none'])
            .default('none')
            .meta({
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
            })
            .exactOptional(),
          breakout_room: z
            .object({
              enable: z
                .boolean()
                .meta({
                  description:
                    'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                })
                .exactOptional(),
              rooms: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({ description: 'Name of the breakout room.' })
                      .exactOptional(),
                    participants: z
                      .array(z.string())
                      .meta({
                        description:
                          'Email addresses of the participants who are to be assigned to the breakout room.',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Create room(s).' })
                .exactOptional(),
            })
            .meta({
              description:
                'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
            })
            .exactOptional(),
          close_registration: z
            .boolean()
            .default(false)
            .meta({ description: 'Close registration after event date' })
            .exactOptional(),
          cn_meeting: z
            .boolean()
            .default(false)
            .meta({ description: 'Host meeting in China.' })
            .exactOptional(),
          contact_email: z
            .string()
            .meta({ description: 'Contact email for registration' })
            .exactOptional(),
          contact_name: z
            .string()
            .meta({ description: 'Contact name for registration' })
            .exactOptional(),
          encryption_type: z
            .enum(['enhanced_encryption', 'e2ee'])
            .meta({
              description:
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
            })
            .exactOptional(),
          global_dial_in_countries: z
            .array(z.string())
            .meta({ description: 'List of global dial-in countries' })
            .exactOptional(),
          host_video: z
            .boolean()
            .meta({ description: 'Start video when the host joins the meeting.' })
            .exactOptional(),
          in_meeting: z
            .boolean()
            .default(false)
            .meta({ description: 'Host meeting in India.' })
            .exactOptional(),
          jbh_time: z
            .union([z.literal(0), z.literal(5), z.literal(10)])
            .meta({
              description:
                'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
            })
            .exactOptional(),
          join_before_host: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Allow participants to join the meeting before the host starts the meeting. This field can only used for scheduled or recurring meetings.\n\n**Note:** If waiting room is enabled, the **join before host** setting will be disabled.',
            })
            .exactOptional(),
          language_interpretation: z
            .object({
              enable: z
                .boolean()
                .meta({
                  description:
                    'Indicate whether or not you would like to enable [language interpretation](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for this meeting.',
                })
                .exactOptional(),
              interpreters: z
                .array(
                  z.object({
                    email: z
                      .email()
                      .meta({ description: 'Email address of the interpreter.' })
                      .exactOptional(),
                    languages: z
                      .string()
                      .meta({
                        description:
                          'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Information associated with the interpreter.' })
                .exactOptional(),
            })
            .meta({
              description:
                "Language interpretation [settings](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for meetings. \n\n**Note:** This feature is only available on certain Webinar add-on, Education, Business and higher plans. If this feature is not enabled on the host's account, this setting will not be applied for the meeting.",
            })
            .exactOptional(),
          meeting_authentication: z
            .boolean()
            .meta({
              description:
                'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
            })
            .exactOptional(),
          mute_upon_entry: z
            .boolean()
            .default(false)
            .meta({ description: 'Mute participants upon entry.' })
            .exactOptional(),
          participant_video: z
            .boolean()
            .meta({ description: 'Start video when participants join the meeting.' })
            .exactOptional(),
          registrants_email_notification: z
            .boolean()
            .meta({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            })
            .exactOptional(),
          registration_type: z
            .union([z.literal(1), z.literal(2), z.literal(3)])
            .default(1)
            .meta({
              description:
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
            })
            .exactOptional(),
          show_share_button: z
            .boolean()
            .meta({
              description:
                'If set to `true`, the registration page for the meeting will include social share buttons.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
            })
            .exactOptional(),
          use_pmi: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Use Personal Meeting ID instead of an automatically generated meeting ID. It can only be used for scheduled meetings, instant meetings and recurring meetings with no fixed time.',
            })
            .exactOptional(),
          waiting_room: z
            .boolean()
            .meta({
              description:
                'Enable waiting room. Note that if the value of this field is set to `true`, it will override and disable the `join_before_host` setting.',
            })
            .exactOptional(),
          watermark: z
            .boolean()
            .default(false)
            .meta({ description: 'Add watermark when viewing a shared screen.' })
            .exactOptional(),
        })
        .meta({ description: 'Meeting settings.' })
        .exactOptional(),
      start_time: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Meeting start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`. Example: "2020-03-31T12:02:00Z"\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
        })
        .exactOptional(),
      template_id: z
        .string()
        .meta({
          description:
            'Unique identifier of the **admin meeting template**. To create admin meeting templates, contact the Zoom support team.\n\nUse this field if you would like to [schedule the meeting from a admin meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/listmeetingtemplates) API.',
        })
        .exactOptional(),
      timezone: z
        .string()
        .meta({
          description:
            'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
        })
        .exactOptional(),
      topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
      tracking_fields: z
        .array(
          z.object({
            field: z.string().meta({ description: 'Label of the tracking field.' }),
            value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
          }),
        )
        .meta({ description: 'Tracking fields' })
        .exactOptional(),
      type: z
        .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
        .default(2)
        .meta({
          description:
            'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.object({
        assistant_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the scheduler who scheduled this meeting on behalf of the host. This field is only returned if you used "schedule_for" option in the [Create a Meeting API request](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate).',
          })
          .exactOptional(),
        host_email: z
          .email()
          .meta({ description: 'Email address of the meeting host.' })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
          })
          .exactOptional(),
        registration_url: z
          .string()
          .meta({
            description:
              'URL using which registrants can register for a meeting. This field is only returned for meetings that have enabled registration.',
          })
          .exactOptional(),
      }),
      z
        .object({
          agenda: z.string().meta({ description: 'Agenda' }).exactOptional(),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time at which this meeting was created.' })
            .exactOptional(),
          duration: z.int().meta({ description: 'Meeting duration.' }).exactOptional(),
          h323_password: z
            .string()
            .meta({ description: 'H.323/SIP room system password' })
            .exactOptional(),
          join_url: z
            .string()
            .meta({
              description:
                'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
            })
            .exactOptional(),
          occurrences: z
            .array(
              z
                .object({
                  duration: z.int().meta({ description: 'Duration.' }).exactOptional(),
                  occurrence_id: z
                    .string()
                    .meta({
                      description:
                        'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                    })
                    .exactOptional(),
                  start_time: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Start time.' })
                    .exactOptional(),
                  status: z.string().meta({ description: 'Occurrence status.' }).exactOptional(),
                })
                .meta({
                  description:
                    'Occurence object. This object is only returned for Recurring Webinars.',
                }),
            )
            .meta({ description: 'Array of occurrence objects.' })
            .exactOptional(),
          password: z
            .string()
            .meta({
              description:
                'Meeting password. Password may only contain the following characters: `[a-z A-Z 0-9 @ - _ * !]`\n\nIf "Require a password when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the password field will be autogenerated in the response even if it is not provided in the API request. \n\n\n',
            })
            .exactOptional(),
          pmi: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
            })
            .exactOptional(),
          recurrence: z
            .object({
              end_date_time: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                })
                .exactOptional(),
              end_times: z
                .int()
                .max(365)
                .default(1)
                .meta({
                  description:
                    'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                })
                .exactOptional(),
              monthly_day: z
                .int()
                .default(1)
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                })
                .exactOptional(),
              monthly_week: z
                .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                })
                .exactOptional(),
              monthly_week_day: z
                .union([
                  z.literal(1),
                  z.literal(2),
                  z.literal(3),
                  z.literal(4),
                  z.literal(5),
                  z.literal(6),
                  z.literal(7),
                ])
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                })
                .exactOptional(),
              repeat_interval: z
                .int()
                .meta({
                  description:
                    'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                })
                .exactOptional(),
              type: z
                .union([z.literal(1), z.literal(2), z.literal(3)])
                .meta({
                  description:
                    'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                }),
              weekly_days: z
                .enum(['1', '2', '3', '4', '5', '6', '7'])
                .default('1')
                .meta({
                  description:
                    'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
            })
            .exactOptional(),
          settings: z
            .object({
              allow_multiple_devices: z
                .boolean()
                .meta({
                  description:
                    'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                })
                .exactOptional(),
              alternative_hosts: z
                .string()
                .meta({
                  description:
                    "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                })
                .exactOptional(),
              alternative_hosts_email_notification: z
                .boolean()
                .default(true)
                .meta({
                  description:
                    'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                })
                .exactOptional(),
              approval_type: z
                .union([z.literal(0), z.literal(1), z.literal(2)])
                .default(2)
                .meta({
                  description:
                    'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                })
                .exactOptional(),
              approved_or_denied_countries_or_regions: z
                .object({
                  approved_list: z
                    .array(z.string())
                    .meta({
                      description:
                        'List of countries/regions from where participants can join this meeting. ',
                    })
                    .exactOptional(),
                  denied_list: z
                    .array(z.string())
                    .meta({
                      description:
                        'List of countries/regions from where participants can not join this meeting. ',
                    })
                    .exactOptional(),
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                    })
                    .exactOptional(),
                  method: z
                    .enum(['approve', 'deny'])
                    .meta({
                      description:
                        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Approve or block users from specific regions/countries from joining this meeting. \n',
                })
                .exactOptional(),
              audio: z
                .enum(['both', 'telephony', 'voip'])
                .default('both')
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                })
                .exactOptional(),
              authentication_domains: z
                .string()
                .meta({
                  description:
                    'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                })
                .exactOptional(),
              authentication_exception: z
                .array(
                  z.object({
                    email: z
                      .email()
                      .meta({ description: 'Email address of the participant.' })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Name of the participant.' })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'The participants added here will receive unique meeting invite links and bypass authentication.',
                })
                .exactOptional(),
              authentication_name: z
                .string()
                .meta({
                  description:
                    'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                })
                .exactOptional(),
              authentication_option: z
                .string()
                .meta({ description: 'Meeting authentication option id.' })
                .exactOptional(),
              auto_recording: z
                .enum(['local', 'cloud', 'none'])
                .default('none')
                .meta({
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                })
                .exactOptional(),
              breakout_room: z
                .object({
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                    })
                    .exactOptional(),
                  rooms: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({ description: 'Name of the breakout room.' })
                          .exactOptional(),
                        participants: z
                          .array(z.string())
                          .meta({
                            description:
                              'Email addresses of the participants who are to be assigned to the breakout room.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Create room(s).' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                })
                .exactOptional(),
              close_registration: z
                .boolean()
                .default(false)
                .meta({ description: 'Close registration after event date' })
                .exactOptional(),
              cn_meeting: z
                .boolean()
                .default(false)
                .meta({ description: 'Host meeting in China.' })
                .exactOptional(),
              contact_email: z
                .string()
                .meta({ description: 'Contact email for registration' })
                .exactOptional(),
              contact_name: z
                .string()
                .meta({ description: 'Contact name for registration' })
                .exactOptional(),
              custom_keys: z
                .array(
                  z.object({
                    key: z
                      .string()
                      .max(64)
                      .meta({ description: 'Custom key associated with the user.' })
                      .exactOptional(),
                    value: z
                      .string()
                      .max(256)
                      .meta({ description: 'Value of the custom key associated with the user.' })
                      .exactOptional(),
                  }),
                )
                .max(10)
                .meta({ description: 'Custom keys and values assigned to the meeting.' })
                .exactOptional(),
              encryption_type: z
                .enum(['enhanced_encryption', 'e2ee'])
                .meta({
                  description:
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                })
                .exactOptional(),
              enforce_login: z
                .boolean()
                .meta({
                  description:
                    'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                })
                .exactOptional(),
              enforce_login_domains: z
                .string()
                .meta({
                  description:
                    'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                })
                .exactOptional(),
              global_dial_in_countries: z
                .array(z.string())
                .meta({ description: 'List of global dial-in countries' })
                .exactOptional(),
              global_dial_in_numbers: z
                .array(
                  z.object({
                    city: z
                      .string()
                      .meta({ description: 'City of the number, if any. For example, Chicago.' })
                      .exactOptional(),
                    country: z
                      .string()
                      .meta({ description: 'Country code. For example, BR.' })
                      .exactOptional(),
                    country_name: z
                      .string()
                      .meta({ description: 'Full name of country. For example, Brazil.' })
                      .exactOptional(),
                    number: z
                      .string()
                      .meta({ description: 'Phone number. For example, +1 2332357613.' })
                      .exactOptional(),
                    type: z
                      .enum(['toll', 'tollfree'])
                      .meta({ description: 'Type of number. ' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Global Dial-in Countries/Regions' })
                .exactOptional(),
              host_video: z
                .boolean()
                .meta({ description: 'Start video when the host joins the meeting.' })
                .exactOptional(),
              in_meeting: z
                .boolean()
                .default(false)
                .meta({ description: 'Host meeting in India.' })
                .exactOptional(),
              jbh_time: z
                .union([z.literal(0), z.literal(5), z.literal(10)])
                .meta({
                  description:
                    'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                })
                .exactOptional(),
              join_before_host: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                })
                .exactOptional(),
              language_interpretation: z
                .object({
                  enable: z.boolean().exactOptional(),
                  interpreters: z
                    .array(
                      z.object({
                        email: z
                          .email()
                          .meta({ description: 'Email address of the interpreter.' })
                          .exactOptional(),
                        languages: z
                          .string()
                          .meta({
                            description:
                              'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Information associated with the interpreter.' })
                    .exactOptional(),
                })
                .exactOptional(),
              meeting_authentication: z
                .boolean()
                .meta({ description: '`true`- Only authenticated users can join meetings.' })
                .exactOptional(),
              mute_upon_entry: z
                .boolean()
                .default(false)
                .meta({ description: 'Mute participants upon entry.' })
                .exactOptional(),
              participant_video: z
                .boolean()
                .meta({ description: 'Start video when participants join the meeting.' })
                .exactOptional(),
              registrants_confirmation_email: z
                .boolean()
                .meta({
                  description:
                    'Send confirmation email to registrants upon successful registration.',
                })
                .exactOptional(),
              registrants_email_notification: z
                .boolean()
                .meta({
                  description:
                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                })
                .exactOptional(),
              registration_type: z
                .union([z.literal(1), z.literal(2), z.literal(3)])
                .default(1)
                .meta({
                  description:
                    'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                })
                .exactOptional(),
              show_share_button: z
                .boolean()
                .meta({
                  description:
                    'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                })
                .exactOptional(),
              use_pmi: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                })
                .exactOptional(),
              waiting_room: z
                .boolean()
                .default(false)
                .meta({ description: 'Enable waiting room' })
                .exactOptional(),
              watermark: z
                .boolean()
                .default(false)
                .meta({ description: 'Add watermark when viewing a shared screen.' })
                .exactOptional(),
            })
            .meta({ description: 'Meeting settings.' })
            .exactOptional(),
          start_time: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Meeting start date-time in UTC/GMT. Example: "2020-03-31T12:02:00Z"',
            })
            .exactOptional(),
          start_url: z
            .string()
            .meta({
              description:
                'URL to start the meeting. This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
            })
            .exactOptional(),
          timezone: z
            .string()
            .meta({ description: 'Timezone to format start_time' })
            .exactOptional(),
          topic: z.string().max(200).meta({ description: 'Meeting topic' }).exactOptional(),
          tracking_fields: z
            .array(
              z.object({
                field: z
                  .string()
                  .meta({ description: 'Label of the tracking field.' })
                  .exactOptional(),
                value: z.string().meta({ description: 'Value for the field.' }).exactOptional(),
                visible: z
                  .boolean()
                  .meta({
                    description:
                      'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users in the meeting options in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Tracking fields' })
            .exactOptional(),
          type: z
            .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
            .default(2)
            .meta({ description: 'Meeting Type' })
            .exactOptional(),
        })
        .meta({ description: 'Meeting object' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPac = os
  .route({
    method: 'GET',
    path: '/users/{userId}/pac',
    tags: ['PAC'],
    summary: "List a user's PAC accounts",
    description:
      "[Personal Audio Conference](https://support.zoom.us/hc/en-us/articles/204517069-Getting-Started-with-Personal-Audio-Conference) (PAC) allows Pro or higher account holders to host meetings through PSTN (phone dial-in) only.<br>Use this API to list a user's PAC accounts.<br><br>\n**Scopes:** `pac:read:admin` `pac:read`<br>\n<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* A Pro or higher plan with [Premium Audio Conferencing](https://support.zoom.us/hc/en-us/articles/204517069-Getting-Started-with-Personal-Audio-Conference) add-on.\n* Personal Audio Conference must be enabled in the user's profile.",
    successDescription: '**HTTP Status Code:** `200` **OK**<br>\nPAC account list returned.',
  })
  .input(z.object({ userId: z.string() }))
  .output(
    z.object({
      pac_accounts: z
        .array(
          z.object({
            conference_id: z.int().meta({ description: 'Conference ID.' }).exactOptional(),
            dedicated_dial_in_number: z
              .array(
                z.object({
                  country: z.string().meta({ description: 'Country code.' }).exactOptional(),
                  number: z
                    .string()
                    .meta({ description: 'Dial-in number: length is less than 16.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'List of dedicated dial-in numbers.' })
              .exactOptional(),
            global_dial_in_numbers: z
              .array(
                z.object({
                  country: z.string().meta({ description: 'Country code.' }).exactOptional(),
                  number: z
                    .string()
                    .meta({ description: 'Dial-in number: length is less than 16.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'List of global dial-in numbers.' })
              .exactOptional(),
            listen_only_password: z
              .string()
              .max(6)
              .meta({ description: 'Listen-Only password: numeric value - length is less than 6.' })
              .exactOptional(),
            participant_password: z
              .string()
              .min(1)
              .max(6)
              .meta({ description: 'Participant password: numeric value - length is less than 6.' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdPassword = os
  .route({
    method: 'PUT',
    path: '/users/{userId}/password',
    tags: ['Users'],
    summary: "Update a user's password",
    description:
      'Update the [password](https://support.zoom.us/hc/en-us/articles/206344385-Change-a-User-s-Password) of a user using which the user can login to Zoom.<br> After this request is processed successfully, an email notification will be sent to the user stating that the password was changed.<br>\n**Scopes:** `user:write:admin` `user:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n**Prerequisites:**<br>\n* Owner or admin of the Zoom account.',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` **OK**<br>\nPassword updated.',
  })
  .input(
    z.object({
      userId: z.string(),
      password: z
        .string()
        .meta({
          description:
            'User password. Should be less than 32 characters.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.',
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPermissions = os
  .route({
    method: 'GET',
    path: '/users/{userId}/permissions',
    tags: ['Users'],
    summary: 'Get user permissions',
    description:
      'Users can be assigned a set of permissions that allows them to access only the pages/information that a user needs to view or edit.<br>\n\nUse this API to get permissions that have been granted to the user.<br><br>\n**Scopes:** `user:read:admin` `user:read`<br>\n \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription: '**HTTP Status Code:** `200`<br>\nUser permissions returned.',
  })
  .input(z.object({ userId: z.string() }))
  .output(
    z
      .object({
        permissions: z
          .array(z.string())
          .meta({ description: 'List of user permissions.' })
          .exactOptional(),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdPicture = os
  .route({
    method: 'POST',
    path: '/users/{userId}/picture',
    tags: ['Users'],
    summary: "Upload a user's profile picture",
    description:
      "Upload a user's profile picture.<br><br>\n\nProvide `multipart/form-data` as the value of the `content-type` header for this request. This API supports JPEG and PNG file formats.\n\n**Scopes:** `user:write:admin` `user:write`<br>\n \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201`<br>Picture uploaded.',
  })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdPresenceStatus = os
  .route({
    method: 'PUT',
    path: '/users/{userId}/presence_status',
    tags: ['Users'],
    summary: "Update a user's presence status",
    description:
      'Users in the Zoom desktop client and mobile apps are assigned with a [presence status](https://support.zoom.us/hc/en-us/articles/360032554051-Status-Icons). The presence status informs users of their contact\'s availability. Users can also change their own presence status to be either "Away", "Do not disturb", or "Available".\n\nUse this API to update a user\'s presence status. A user\'s status can not be updated more than once per minute, i.e., you can only submit a maximum of 1 update request/minute for a single user.<br>Note that a user\'s presence status can not be updated using this API if the user is not logged in to the Zoom client.\n\n**Scopes:** `user:write`, `user:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\n\nStatus updated succesfully.\n',
  })
  .input(
    z.object({
      userId: z.string(),
      duration: z
        .int()
        .min(20)
        .max(1440)
        .meta({
          description:
            "If you're updating the status to `Do_Not_Disturb`, specify a duration in minutes for which the status should remain as `Do_Not_Disturb`. \n\nThe default value is 20 minutes and the maximum allowed value is 1440 minutes.",
        })
        .exactOptional(),
      status: z
        .enum(['Do_No_Disturb', 'Away', 'Available'])
        .meta({
          description:
            'Presence status of the user. The value can be set to one of the following:<br>\n* `Away`\n* `Do_Not_Disturb`\n* `Available`\n\nUsers who are on Zoom Client with a version **lower than 5.3.0** can update the status from:\n* `Away` to `Do_Not_Disturb` \n* `Available` to `Do-Not_Disturb`\n\nUsers who are on **Zoom Client 5.3.0** or higher can update the status from:\n* `Do_Not_Disturb` to `Away`\n* `Do_Not_Disturb` to `Available`\n* `Available` to `Away`\n* `Away` to `Available`',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdRecordings = os
  .route({
    method: 'GET',
    path: '/users/{userId}/recordings',
    tags: ['Cloud Recording'],
    summary: 'List all recordings',
    description:
      'When a user records a meeting or a webinar by choosing the **Record to the Cloud** option, the video, audio, and chat text are recorded in the Zoom cloud. \n\nUse this API to list all [Cloud recordings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording) of a user.<br>\n> To access a user\'s password protected cloud recording, add an "access_token" parameter to the download URL and provide either the [JWT](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app) or the user\'s OAuth access token as the value of the "access_token" parameter. \n<br>\n\n**Scopes:** `recording:read:admin` `recording:read`  <br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites:** \n* Pro or a higher plan.\n* Cloud Recording must be enabled on the user\'s account.',
    successDescription: '**HTTP Status Code:** `200`<br>\nList of recording objects returned.',
  })
  .input(
    z.object({
      userId: z.string(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
      mc: z.string().default('false').exactOptional(),
      trash: z.stringbool().default(false).exactOptional(),
      from: z.iso.date().exactOptional(),
      to: z.iso.date().exactOptional(),
      trash_type: z.string().default('meeting_recordings').exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        z.intersection(
          z
            .object({
              from: z.iso.date().meta({ description: 'Start Date.' }).exactOptional(),
              to: z.iso.date().meta({ description: 'End Date.' }).exactOptional(),
            })
            .meta({ description: 'DateTime Object.' }),
          z
            .object({
              next_page_token: z
                .string()
                .meta({
                  description:
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                })
                .exactOptional(),
              page_count: z
                .int()
                .meta({ description: 'The number of pages returned for the request made.' })
                .exactOptional(),
              page_size: z
                .int()
                .max(300)
                .default(30)
                .meta({ description: 'The number of records returned within a single API call.' })
                .exactOptional(),
              total_records: z
                .int()
                .meta({ description: 'The number of all records available across pages.' })
                .exactOptional(),
            })
            .meta({ description: 'Pagination object.' }),
        ),
        z.object({
          meetings: z
            .array(
              z
                .intersection(
                  z.object({
                    account_id: z
                      .string()
                      .meta({ description: 'Unique Identifier of the user account.' })
                      .exactOptional(),
                    duration: z.int().meta({ description: 'Meeting duration.' }).exactOptional(),
                    host_id: z
                      .string()
                      .meta({ description: 'ID of the user set as host of meeting.' })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'Meeting ID - also known as the meeting number.' })
                      .exactOptional(),
                    recording_count: z
                      .string()
                      .meta({
                        description:
                          'Number of recording files returned in the response of this API call.',
                      })
                      .exactOptional(),
                    start_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The time at which the meeting started.' })
                      .exactOptional(),
                    topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
                    total_size: z
                      .string()
                      .meta({ description: 'Total size of the recording.' })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                      })
                      .exactOptional(),
                    uuid: z
                      .string()
                      .meta({
                        description:
                          'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                      })
                      .exactOptional(),
                  }),
                  z
                    .object({
                      recording_files: z
                        .array(
                          z
                            .object({
                              deleted_time: z
                                .string()
                                .meta({
                                  description:
                                    'The time at which recording was deleted. Returned in the response only for trash query.',
                                })
                                .exactOptional(),
                              download_url: z
                                .string()
                                .meta({
                                  description:
                                    "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                                })
                                .exactOptional(),
                              file_size: z
                                .number()
                                .meta({ description: 'The recording file size.' })
                                .exactOptional(),
                              file_type: z
                                .string()
                                .meta({
                                  description:
                                    'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                                })
                                .exactOptional(),
                              id: z
                                .string()
                                .meta({
                                  description:
                                    'The recording file ID. Included in the response of general query.',
                                })
                                .exactOptional(),
                              meeting_id: z
                                .string()
                                .meta({ description: 'The meeting ID. ' })
                                .exactOptional(),
                              play_url: z
                                .string()
                                .meta({
                                  description:
                                    'The URL using which a recording file can be played.',
                                })
                                .exactOptional(),
                              recording_end: z
                                .string()
                                .meta({
                                  description: 'The recording end time. Response in general query.',
                                })
                                .exactOptional(),
                              recording_start: z
                                .string()
                                .meta({ description: 'The recording start time.' })
                                .exactOptional(),
                              recording_type: z
                                .string()
                                .meta({
                                  description:
                                    'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                                })
                                .exactOptional(),
                              status: z
                                .literal('completed')
                                .meta({ description: 'The recording status.' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Recording file object.' }),
                        )
                        .meta({ description: 'List of recording file.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'List of recording file.' }),
                )
                .meta({ description: 'The recording meeting object.' }),
            )
            .meta({ description: 'List of recordings.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of recordings.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdSchedulers = os
  .route({
    method: 'GET',
    path: '/users/{userId}/schedulers',
    tags: ['Users'],
    summary: 'List user schedulers',
    description:
      'List all the schedulers of a user. Schedulers in this context are the users for whom the current user can schedule meetings for.\n\nFor instance, if the current user (i.e., the user whose userId was passed in the path parameter of this API call) is user A, the response of this API will contain a list of user(s), for whom user A can schedule and manage meetings. User A is the assistant of these users and thus has scheduling privilege for these user(s). \n\n**Prerequisites**:\n* Current user must be under the same account as the scheduler.<br>\n**Scopes**: `user:read:admin` `user:read`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200`<br>Successfully listed all schedulers of the user.',
  })
  .input(z.object({ userId: z.string() }))
  .output(
    z
      .object({
        schedulers: z
          .array(
            z.object({
              email: z
                .string()
                .meta({ description: 'Email address of the scheduler.' })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'Unique Identifier (User ID) of the Scheduler.' })
                .exactOptional(),
              pmi: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'PMI of the meeting host in long (int64) format.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of users for whom the current user can schedule meetings.' })
          .exactOptional(),
      })
      .meta({ description: "List of user's schedulers." }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdSchedulers = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}/schedulers',
    tags: ['Users'],
    summary: 'Delete user schedulers',
    description:
      "Delete all of a user's schedulers. Schedulers are users on whose behalf the current user (assistant) can schedule meetings for. By calling this API, the current user will no longer be a scheduling assistant of any user. \n\n**Prerequisite**: Current user (assistant) must be under the same account as the scheduler.<br>\n**Scopes**: `user:write:admin` `user:write`\n \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br> All schedulers deleted.\n',
  })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdSchedulersSchedulerId = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}/schedulers/{schedulerId}',
    tags: ['Users'],
    summary: 'Delete a scheduler',
    description:
      'Delete a Scheduler.\n\nSchedulers are users on whose behalf the current user (assistant) can schedule meetings for. By calling this API, the current user will no longer be a scheduling assistant of this scheduler. \n\n**Prerequisite**: Current user must be under the same account as the scheduler.<br>\n**Scopes**: `user:write:admin` `user:write`\n \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nScheduler deleted.',
  })
  .input(z.object({ userId: z.string(), schedulerId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdSettings = os
  .route({
    method: 'GET',
    path: '/users/{userId}/settings',
    tags: ['Users'],
    summary: 'Get user settings',
    description:
      "Retrieve a user's settings.<br><br>\n**Scopes:** `user:read:admin` `user:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
    successDescription: '**HTTP Status Code:** `200`<br>\nUser settings returned.',
  })
  .input(
    z.object({
      userId: z.string(),
      login_type: z.enum(['0', '1', '99', '100', '101']).exactOptional(),
      option: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.enum(['meeting_authentication', 'recording_authentication']),
        )
        .exactOptional(),
      custom_query_fields: z.string().exactOptional(),
    }),
  )
  .output(
    z.xor([
      z.object({
        email_notification: z
          .object({
            alternative_host_reminder: z
              .boolean()
              .default(false)
              .meta({ description: 'When an alternative host is set or removed from a meeting.' })
              .exactOptional(),
            cancel_meeting_reminder: z
              .boolean()
              .default(false)
              .meta({ description: 'When a meeting is cancelled.' })
              .exactOptional(),
            jbh_reminder: z
              .boolean()
              .default(false)
              .meta({ description: 'When attendees join meeting before host.' })
              .exactOptional(),
            schedule_for_reminder: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
              })
              .exactOptional(),
          })
          .meta({ description: '' })
          .exactOptional(),
        feature: z
          .object({
            cn_meeting: z.boolean().meta({ description: 'Host meeting in China.' }).exactOptional(),
            in_meeting: z.boolean().meta({ description: 'Host meeting in India.' }).exactOptional(),
            large_meeting: z
              .boolean()
              .meta({ description: 'Large meeting feature.' })
              .exactOptional(),
            large_meeting_capacity: z
              .int()
              .meta({
                description:
                  'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
              })
              .exactOptional(),
            meeting_capacity: z
              .int()
              .meta({ description: 'User’s meeting capacity.' })
              .exactOptional(),
            webinar: z.boolean().meta({ description: 'Webinar feature.' }).exactOptional(),
            webinar_capacity: z
              .int()
              .meta({
                description:
                  'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
              })
              .exactOptional(),
            zoom_phone: z.boolean().meta({ description: 'Zoom phone feature.' }).exactOptional(),
          })
          .meta({ description: '' })
          .exactOptional(),
        in_meeting: z
          .object({
            allow_live_streaming: z
              .boolean()
              .meta({ description: 'Allow live streaming.' })
              .exactOptional(),
            annotation: z
              .boolean()
              .default(false)
              .meta({ description: 'Allow participants to use annotation tools.' })
              .exactOptional(),
            attendee_on_hold: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
              })
              .exactOptional(),
            auto_saving_chat: z
              .boolean()
              .default(false)
              .meta({ description: 'Auto save all in-meeting chats.' })
              .exactOptional(),
            breakout_room: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Allow host to split meeting participants into separate breakout rooms.',
              })
              .exactOptional(),
            chat: z
              .boolean()
              .default(false)
              .meta({ description: 'Enable chat during meeting for all participants.' })
              .exactOptional(),
            closed_caption: z
              .boolean()
              .default(false)
              .meta({ description: 'Enable closed captions.' })
              .exactOptional(),
            co_host: z
              .boolean()
              .default(false)
              .meta({ description: 'Allow the host to add co-hosts.' })
              .exactOptional(),
            custom_data_center_regions: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
              })
              .exactOptional(),
            custom_live_streaming_service: z
              .boolean()
              .meta({ description: 'Allow custom live streaming.' })
              .exactOptional(),
            custom_service_instructions: z
              .string()
              .meta({ description: 'Custom service instructions.' })
              .exactOptional(),
            data_center_regions: z
              .union([
                z.literal('HK'),
                z.literal('AU'),
                z.literal('IN'),
                z.literal('TY'),
                z.literal('CN'),
                z.literal('US'),
                z.literal('CA'),
                z.literal('DE'),
                z.literal('NL'),
                z.literal('LA'),
              ])
              .meta({
                description:
                  'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              })
              .exactOptional(),
            e2e_encryption: z
              .boolean()
              .meta({
                description:
                  'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
              })
              .exactOptional(),
            entry_exit_chime: z
              .enum(['host', 'all', 'none'])
              .default('all')
              .meta({
                description:
                  'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
              })
              .exactOptional(),
            far_end_camera_control: z
              .boolean()
              .default(false)
              .meta({ description: 'Allow another user to take control of the camera.' })
              .exactOptional(),
            feedback: z
              .boolean()
              .default(false)
              .meta({
                description: 'Enable option to send feedback to Zoom at the end of the meeting.',
              })
              .exactOptional(),
            file_transfer: z
              .boolean()
              .meta({
                description:
                  'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
              })
              .exactOptional(),
            group_hd: z
              .boolean()
              .default(false)
              .meta({ description: 'Enable group HD video.' })
              .exactOptional(),
            non_verbal_feedback: z
              .boolean()
              .default(false)
              .meta({ description: 'Enable non-verbal feedback through screens.' })
              .exactOptional(),
            polling: z
              .boolean()
              .default(false)
              .meta({ description: 'Add polls to the meeting controls.' })
              .exactOptional(),
            private_chat: z
              .boolean()
              .default(false)
              .meta({
                description: 'Enable 1:1 private chat between participants during meetings.',
              })
              .exactOptional(),
            record_play_voice: z
              .boolean()
              .meta({ description: 'Record and play their own voice.' })
              .exactOptional(),
            remote_control: z
              .boolean()
              .default(false)
              .meta({ description: 'Enable remote control during screensharing.' })
              .exactOptional(),
            remote_support: z
              .boolean()
              .default(false)
              .meta({ description: 'Allow host to provide 1:1 remote support to a participant.' })
              .exactOptional(),
            request_permission_to_unmute: z
              .boolean()
              .meta({
                description:
                  'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
              })
              .exactOptional(),
            screen_sharing: z
              .boolean()
              .meta({
                description:
                  'Allow host and participants to share their screen or content during meetings\n',
              })
              .exactOptional(),
            share_dual_camera: z
              .boolean()
              .default(false)
              .meta({ description: 'Share dual camera (deprecated).' })
              .exactOptional(),
            show_meeting_control_toolbar: z
              .boolean()
              .meta({ description: 'Always show meeting controls during a meeting.' })
              .exactOptional(),
            virtual_background: z
              .boolean()
              .default(false)
              .meta({ description: 'Enable virtual background.' })
              .exactOptional(),
            virtual_background_settings: z
              .object({
                allow_upload_custom: z
                  .boolean()
                  .meta({ description: 'Allow user to upload custom backgrounds.' })
                  .exactOptional(),
                allow_videos: z
                  .boolean()
                  .meta({ description: 'Allow use of videos for virtual backgrounds.' })
                  .exactOptional(),
                enable: z
                  .boolean()
                  .meta({ description: 'Enable virtual background.' })
                  .exactOptional(),
                files: z
                  .array(
                    z.object({
                      id: z
                        .string()
                        .meta({ description: 'Unique identifier of the file.' })
                        .exactOptional(),
                      is_default: z
                        .boolean()
                        .meta({
                          description:
                            'Indicates whether or not this file is the default virtual background file.',
                        })
                        .exactOptional(),
                      name: z.string().meta({ description: 'File name.' }).exactOptional(),
                      size: z.string().meta({ description: 'File size.' }).exactOptional(),
                      type: z.string().meta({ description: 'File type.' }).exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .meta({ description: 'Settings to manage virtual background.' })
              .exactOptional(),
            waiting_room: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Enable Waiting room - if enabled, attendees can only join after host approves.',
              })
              .exactOptional(),
            who_can_share_screen: z
              .enum(['host', 'all'])
              .meta({
                description:
                  'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              })
              .exactOptional(),
            who_can_share_screen_when_someone_is_sharing: z
              .enum(['host', 'all'])
              .meta({
                description:
                  'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              })
              .exactOptional(),
            workplace_by_facebook: z
              .boolean()
              .meta({ description: 'Allow livestreaming by host through Workplace by Facebook.' })
              .exactOptional(),
          })
          .meta({ description: '' })
          .exactOptional(),
        profile: z
          .object({
            recording_storage_location: z
              .object({
                allowed_values: z
                  .array(z.string())
                  .meta({
                    description:
                      'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                  })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({ description: 'Abbreviated country code.' })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        recording: z
          .object({
            ask_host_to_confirm_disclaimer: z
              .boolean()
              .meta({ description: 'Ask host to confirm the disclaimer.' })
              .exactOptional(),
            ask_participants_to_consent_disclaimer: z
              .boolean()
              .meta({
                description:
                  'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
              })
              .exactOptional(),
            auto_delete_cmr: z
              .boolean()
              .default(false)
              .meta({ description: 'Auto delete cloud recordings.' })
              .exactOptional(),
            auto_delete_cmr_days: z
              .int()
              .min(1)
              .max(60)
              .meta({ description: 'A specified number of days of auto delete cloud recordings.' })
              .exactOptional(),
            auto_recording: z
              .enum(['local', 'cloud', 'none'])
              .default('local')
              .meta({
                description:
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
              })
              .exactOptional(),
            cloud_recording: z
              .boolean()
              .default(false)
              .meta({ description: 'Cloud recording.' })
              .exactOptional(),
            host_pause_stop_recording: z
              .boolean()
              .default(false)
              .meta({ description: 'Host can pause/stop the auto recording in the cloud.' })
              .exactOptional(),
            ip_address_access_control: z
              .object({
                enable: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                  })
                  .exactOptional(),
                ip_addresses_or_ranges: z
                  .string()
                  .meta({
                    description:
                      'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Setting to allow cloud recording access only from specific IP address ranges.\n',
              })
              .exactOptional(),
            local_recording: z.boolean().meta({ description: 'Local recording.' }).exactOptional(),
            record_audio_file: z
              .boolean()
              .default(false)
              .meta({ description: 'Record an audio only file.' })
              .exactOptional(),
            record_gallery_view: z
              .boolean()
              .default(false)
              .meta({ description: 'Record the gallery view.' })
              .exactOptional(),
            record_speaker_view: z
              .boolean()
              .default(false)
              .meta({ description: 'Record the active speaker view.' })
              .exactOptional(),
            recording_audio_transcript: z
              .boolean()
              .meta({ description: 'Audio transcript.' })
              .exactOptional(),
            recording_disclaimer: z
              .boolean()
              .meta({
                description: 'Show a disclaimer to participants before a recording starts\n',
              })
              .exactOptional(),
            recording_password_requirement: z
              .object({
                have_letter: z
                  .boolean()
                  .meta({
                    description:
                      'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                  })
                  .exactOptional(),
                have_number: z
                  .boolean()
                  .meta({
                    description:
                      'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                  })
                  .exactOptional(),
                have_special_character: z
                  .boolean()
                  .meta({
                    description:
                      'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                  })
                  .exactOptional(),
                length: z
                  .int()
                  .max(10)
                  .meta({ description: 'Minimum required length for the passcode.' })
                  .exactOptional(),
                only_allow_numeric: z
                  .boolean()
                  .meta({
                    description:
                      'Indicates whether or not passcode must contain only numeric characters.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
              })
              .exactOptional(),
            save_chat_text: z
              .boolean()
              .default(false)
              .meta({ description: 'Save chat text from the meeting.' })
              .exactOptional(),
            show_timestamp: z
              .boolean()
              .default(false)
              .meta({ description: 'Show timestamp on video.' })
              .exactOptional(),
          })
          .meta({ description: '' })
          .exactOptional(),
        schedule_meeting: z
          .object({
            audio_type: z
              .enum(['both', 'telephony', 'voip', 'thirdParty'])
              .default('voip')
              .meta({
                description:
                  'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
              })
              .exactOptional(),
            default_password_for_scheduled_meetings: z
              .string()
              .meta({ description: 'Passcode for already scheduled meetings\n' })
              .exactOptional(),
            embed_password_in_join_link: z
              .boolean()
              .meta({
                description:
                  'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
              })
              .exactOptional(),
            force_pmi_jbh_password: z
              .boolean()
              .meta({
                description:
                  'Require a passcode for personal meetings if attendees can join before host.',
              })
              .exactOptional(),
            host_video: z
              .boolean()
              .meta({ description: 'Start meetings with host video on.' })
              .exactOptional(),
            join_before_host: z
              .boolean()
              .meta({ description: 'Join the meeting before host arrives.' })
              .exactOptional(),
            meeting_password_requirement: z
              .object({
                consecutive_characters_length: z
                  .union([
                    z.literal(0),
                    z.literal(4),
                    z.literal(5),
                    z.literal(6),
                    z.literal(7),
                    z.literal(8),
                  ])
                  .exactOptional(),
                have_letter: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                  })
                  .exactOptional(),
                have_number: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                  })
                  .exactOptional(),
                have_special_character: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                  })
                  .exactOptional(),
                have_upper_and_lower_characters: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                  })
                  .exactOptional(),
                length: z
                  .int()
                  .meta({
                    description:
                      'The minimum length that the meeting/webinar passcode needs to have.',
                  })
                  .exactOptional(),
                only_allow_numeric: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, the passcode must only contain numbers and no other characters.',
                  })
                  .exactOptional(),
                weak_enhance_detection: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, users will be informed if the provided passcode is weak.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              })
              .exactOptional(),
            participants_video: z
              .boolean()
              .meta({ description: 'Start meetings with participants video on.' })
              .exactOptional(),
            personal_meeting: z
              .boolean()
              .meta({
                description:
                  'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
              })
              .exactOptional(),
            pmi_password: z.string().meta({ description: 'PMI passcode\n' }).exactOptional(),
            pstn_password_protected: z
              .boolean()
              .meta({
                description: 'Generate and require passcode for participants joining by phone.',
              })
              .exactOptional(),
            require_password_for_instant_meetings: z
              .boolean()
              .meta({
                description:
                  'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              })
              .exactOptional(),
            require_password_for_pmi_meetings: z
              .enum(['jbh_only', 'all', 'none'])
              .meta({
                description:
                  'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              })
              .exactOptional(),
            require_password_for_scheduled_meetings: z
              .boolean()
              .meta({
                description: 'Require a passcode for meetings which have already been scheduled\n',
              })
              .exactOptional(),
            require_password_for_scheduling_new_meetings: z
              .boolean()
              .meta({
                description:
                  'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              })
              .exactOptional(),
            use_pmi_for_instant_meetings: z
              .boolean()
              .meta({
                description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
              })
              .exactOptional(),
            use_pmi_for_scheduled_meetings: z
              .boolean()
              .meta({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' })
              .exactOptional(),
          })
          .meta({ description: '' })
          .exactOptional(),
        telephony: z
          .object({
            audio_conference_info: z
              .string()
              .max(2048)
              .default('')
              .meta({ description: 'Third party audio conference info.' })
              .exactOptional(),
            show_international_numbers_link: z
              .boolean()
              .meta({ description: 'Show the international numbers link on the invitation email.' })
              .exactOptional(),
            telephony_regions: z
              .object({
                allowed_values: z
                  .array(z.string())
                  .meta({
                    description: 'Telephony region options provided by Zoom to select from.',
                  })
                  .exactOptional(),
                selection_values: z
                  .array(z.string())
                  .meta({
                    description:
                      'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Indicates where most of the participants call into or call from duriing a meeting.',
              })
              .exactOptional(),
            third_party_audio: z
              .boolean()
              .meta({ description: 'Third party audio conference.' })
              .exactOptional(),
          })
          .exactOptional(),
        tsp: z
          .object({
            call_out: z.boolean().meta({ description: 'Call Out' }).exactOptional(),
            call_out_countries: z
              .array(z.any())
              .meta({ description: 'Call Out Countries/Regions' })
              .exactOptional(),
            show_international_numbers_link: z
              .boolean()
              .meta({ description: 'Show international numbers link on the invitation email' })
              .exactOptional(),
          })
          .meta({ description: 'Account Settings: TSP.' })
          .exactOptional(),
      }),
      z.xor([
        z.object({
          authentication_options: z
            .array(
              z.object({
                default_option: z
                  .boolean()
                  .meta({ description: 'Authentication default option' })
                  .exactOptional(),
                domains: z.string().meta({ description: 'Authentication domains' }).exactOptional(),
                id: z.string().meta({ description: 'Authentication id' }).exactOptional(),
                name: z.string().meta({ description: 'Authentication name' }).exactOptional(),
                type: z
                  .enum([
                    'enforce_login',
                    'enforce_login_with_same_account',
                    'enforce_login_with_domains',
                  ])
                  .meta({
                    description:
                      ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                  })
                  .exactOptional(),
                visible: z
                  .boolean()
                  .meta({ description: 'Authentication visible' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Meeting Authentication Options' })
            .exactOptional(),
          meeting_authentication: z
            .boolean()
            .meta({ description: 'Only authenticated users can join meetings' })
            .exactOptional(),
        }),
        z.object({
          authentication_options: z
            .array(
              z.object({
                default_option: z
                  .boolean()
                  .meta({ description: 'Authentication default option' })
                  .exactOptional(),
                domains: z.string().meta({ description: 'Authentication domians' }).exactOptional(),
                id: z.string().meta({ description: 'Authentication id' }).exactOptional(),
                name: z.string().meta({ description: 'Authentication name' }).exactOptional(),
                type: z
                  .enum(['internally', 'enforce_login', 'enforce_login_with_domains'])
                  .meta({ description: 'Authentication type' })
                  .exactOptional(),
                visible: z
                  .boolean()
                  .meta({ description: 'Authentication visible' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Authentication Options' })
            .exactOptional(),
          recording_authentication: z
            .boolean()
            .meta({ description: 'Only authenticated users can view cloud recordings' })
            .exactOptional(),
        }),
      ]),
      z.object({
        meeting_security: z
          .object({
            auto_security: z
              .boolean()
              .meta({
                description:
                  '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
              })
              .exactOptional(),
            embed_password_in_join_link: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
              })
              .exactOptional(),
            encryption_type: z
              .enum(['enhanced_encryption', 'e2ee'])
              .meta({
                description:
                  'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              })
              .exactOptional(),
            end_to_end_encrypted_meetings: z
              .boolean()
              .meta({
                description:
                  'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
              })
              .exactOptional(),
            meeting_password: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
              })
              .exactOptional(),
            meeting_password_requirement: z
              .object({
                consecutive_characters_length: z
                  .union([
                    z.literal(0),
                    z.literal(4),
                    z.literal(5),
                    z.literal(6),
                    z.literal(7),
                    z.literal(8),
                  ])
                  .exactOptional(),
                have_letter: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                  })
                  .exactOptional(),
                have_number: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                  })
                  .exactOptional(),
                have_special_character: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                  })
                  .exactOptional(),
                have_upper_and_lower_characters: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                  })
                  .exactOptional(),
                length: z
                  .int()
                  .meta({
                    description:
                      'The minimum length that the meeting/webinar passcode needs to have.',
                  })
                  .exactOptional(),
                only_allow_numeric: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, the passcode must only contain numbers and no other characters.',
                  })
                  .exactOptional(),
                weak_enhance_detection: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, users will be informed if the provided passcode is weak.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              })
              .exactOptional(),
            phone_password: z
              .boolean()
              .meta({
                description:
                  'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
              })
              .exactOptional(),
            pmi_password: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
              })
              .exactOptional(),
            require_password_for_scheduled_meeting: z
              .boolean()
              .meta({
                description: 'Require a passcode for meetings which have already been scheduled.\n',
              })
              .exactOptional(),
            require_password_for_scheduled_webinar: z
              .boolean()
              .meta({
                description: 'Require a passcode for webinars which have already been scheduled.\n',
              })
              .exactOptional(),
            waiting_room: z
              .boolean()
              .meta({
                description:
                  'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
              })
              .exactOptional(),
            waiting_room_settings: z
              .object({
                participants_to_place_in_waiting_room: z
                  .union([z.literal(0), z.literal(1), z.literal(2)])
                  .meta({
                    description:
                      '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                  })
                  .exactOptional(),
                users_who_can_admit_participants_from_waiting_room: z
                  .int()
                  .meta({
                    description:
                      'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                  })
                  .exactOptional(),
                whitelisted_domains_for_waiting_room: z
                  .string()
                  .meta({
                    description:
                      'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                  })
                  .exactOptional(),
              })
              .meta({
                description: 'Specify the settings to be applied if waiting room is enabled.',
              })
              .exactOptional(),
            webinar_password: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdSettings = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}/settings',
    tags: ['Users'],
    summary: 'Update user settings',
    description:
      "Update a user's settings.<br><br>\n**Scopes:** `user:write:admin` `user:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `200`<br>\nUser settings updated',
  })
  .input(
    z.object({
      userId: z.string(),
      option: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.enum(['meeting_authentication', 'recording_authentication', 'meeting_secuirty']),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdSettingsVirtualBackgrounds = os
  .route({
    method: 'POST',
    path: '/users/{userId}/settings/virtual_backgrounds',
    tags: ['Users'],
    summary: 'Upload virtual background files',
    description:
      'Use this API to [upload virtual background files](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background) for a user. \n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `user:write:admin`\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201` **Created** <br>\n',
  })
  .input(z.object({ userId: z.string() }))
  .output(
    z.object({
      id: z.string().meta({ description: 'Unique identifier of the file.' }).exactOptional(),
      is_default: z
        .boolean()
        .meta({
          description: 'Indicate whether or not this file is the default virtual background file.',
        })
        .exactOptional(),
      name: z.string().meta({ description: 'File name.' }).exactOptional(),
      size: z.string().meta({ description: 'File size.' }).exactOptional(),
      type: z.string().meta({ description: 'File type.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdSettingsVirtualBackgrounds = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}/settings/virtual_backgrounds',
    tags: ['Users'],
    summary: 'Delete virtual background files',
    description:
      'Delete existing virtual background file(s) of a user. \n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `user:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` **No Content** <br>\nDeleted.\n',
  })
  .input(z.object({ userId: z.string(), file_ids: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdStatus = os
  .route({
    method: 'PUT',
    path: '/users/{userId}/status',
    tags: ['Users'],
    summary: 'Update user status',
    description:
      'An account owner or admins can deactivate as well as activate a user in a Zoom account. Deactivating a user will remove all licenses associated with a user. It will prevent the deactivated user from logging into their Zoom account. A deactivated user can be reactivated. Reactivating a user grants the user access to login to their Zoom account.<br> Use this API to either [deactivate](https://support.zoom.us/hc/en-us/articles/115005269946-Remove-User-from-your-Account#h_6a9bc1c3-d739-4945-b1f2-00b3b88fb5cc) an active user or to [reactivate](https://support.zoom.us/hc/en-us/articles/115005269946-Remove-User-from-your-Account#h_16319724-d120-4be6-af5d-31582d134ea0) a deactivated user .<br><br>**Scopes:** `user:write:admin` `user:write`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
  })
  .input(
    z.object({
      userId: z.string(),
      action: z
        .enum(['activate', 'deactivate'])
        .meta({
          description:
            'The action types:<br>`activate` - Activate a deactivated user.<br>`deactivate` - Deactivate a user.',
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdToken = os
  .route({
    method: 'GET',
    path: '/users/{userId}/token',
    tags: ['Users'],
    summary: 'Get a user token',
    description:
      "Retrieve a user's token.<br><br> This token is used for starting meetings with the Client SDK.<br>\n**Scopes:** `user:read:admin` `user:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\nIf a user signed into Zoom using Google or Facebook, a null value will be returned for the token. To get the token with this API, ask the user to sign into Zoom using their email and password instead.",
    successDescription: '**HTTP Status Code:** `200`<br>\nToken returned.',
  })
  .input(
    z.object({
      userId: z.string(),
      type: z.enum(['token', 'zak']).exactOptional(),
      ttl: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ token: z.string().meta({ description: 'User token.' }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdToken = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}/token',
    tags: ['Users'],
    summary: "Revoke a user's SSO token",
    description:
      "Revoke a user's SSO token.<br><br> After calling this API, the SSO user will be logged out of their current Zoom session.<br>\n**Scopes:** `user:write:admin` `user:write`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nToken deleted.',
  })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdTsp = os
  .route({
    method: 'GET',
    path: '/users/{userId}/tsp',
    tags: ['TSP'],
    summary: "List user's TSP accounts",
    description:
      'A user can have a maximum of two TSP accounts. Use this API to list all TSP accounts of a user.<br><br>\n**Scopes:** `tsp:read:admin` `tsp:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription:
      '**HTTP Status Code:** `200` **OK**<br>\nTSP account list returned successfully.',
  })
  .input(z.object({ userId: z.string() }))
  .output(
    z.object({
      tsp_accounts: z
        .array(
          z
            .object({
              conference_code: z
                .string()
                .min(1)
                .max(16)
                .meta({ description: 'Conference code: numeric value, length is less than 16.' }),
              dial_in_numbers: z
                .array(
                  z.object({
                    code: z.string().max(6).meta({ description: 'Country code.' }).exactOptional(),
                    country_label: z
                      .string()
                      .max(10)
                      .meta({
                        description: 'Country Label, if passed, will display in place of code.',
                      })
                      .exactOptional(),
                    number: z
                      .string()
                      .min(1)
                      .max(16)
                      .meta({ description: 'Dial-in number: length is less than 16.' })
                      .exactOptional(),
                    type: z
                      .enum(['toll', 'tollfree', 'media_link'])
                      .meta({
                        description:
                          'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'List of dial in numbers.' })
                .exactOptional(),
              id: z
                .union([z.literal(1), z.literal(2)])
                .meta({ description: 'The ID of the TSP account.' })
                .exactOptional(),
              leader_pin: z
                .string()
                .min(1)
                .max(16)
                .meta({ description: 'Leader PIN: numeric value, length is less than 16.' }),
              tsp_bridge: z
                .enum(['US_TSP_TB', 'EU_TSP_TB'])
                .meta({ description: 'Telephony bridge\n' })
                .exactOptional(),
            })
            .meta({ description: 'List of TSP accounts.' }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdTsp = os
  .route({
    method: 'POST',
    path: '/users/{userId}/tsp',
    tags: ['TSP'],
    summary: "Add a user's TSP account",
    description:
      "Add a user's TSP account.<br><br>\n**Scopes:** `tsp:write:admin` `tsp:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n",
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201`<br>\nTSP account added.',
  })
  .input(
    z.object({
      userId: z.string(),
      conference_code: z
        .string()
        .min(1)
        .max(16)
        .meta({ description: 'Conference code: numeric value, length is less than 16.' }),
      dial_in_numbers: z
        .array(
          z.object({
            code: z.string().max(6).meta({ description: 'Country code.' }).exactOptional(),
            country_label: z
              .string()
              .max(10)
              .meta({ description: 'Country Label, if passed, will display in place of code.' })
              .exactOptional(),
            number: z
              .string()
              .min(1)
              .max(16)
              .meta({ description: 'Dial-in number: length is less than 16.' })
              .exactOptional(),
            type: z
              .enum(['toll', 'tollfree', 'media_link'])
              .meta({
                description:
                  'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of dial in numbers.' })
        .exactOptional(),
      leader_pin: z
        .string()
        .min(1)
        .max(16)
        .meta({ description: 'Leader PIN: numeric value, length is less than 16.' }),
      tsp_bridge: z
        .enum(['US_TSP_TB', 'EU_TSP_TB'])
        .meta({ description: 'Telephony bridge' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        conference_code: z
          .string()
          .min(1)
          .max(16)
          .meta({ description: 'Conference code: numeric value, length is less than 16.' }),
        dial_in_numbers: z
          .array(
            z.object({
              code: z.string().max(6).meta({ description: 'Country code.' }).exactOptional(),
              country_label: z
                .string()
                .max(10)
                .meta({ description: 'Country Label, if passed, will display in place of code.' })
                .exactOptional(),
              number: z
                .string()
                .min(1)
                .max(16)
                .meta({ description: 'Dial-in number: length is less than 16.' })
                .exactOptional(),
              type: z
                .enum(['toll', 'tollfree', 'media_link'])
                .meta({
                  description:
                    'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of dial in numbers.' })
          .exactOptional(),
        leader_pin: z
          .string()
          .min(1)
          .max(16)
          .meta({ description: 'Leader PIN: numeric value, length is less than 16.' }),
        tsp_bridge: z
          .enum(['US_TSP_TB', 'EU_TSP_TB'])
          .meta({ description: 'Telephony bridge' })
          .exactOptional(),
      })
      .meta({ description: 'List of TSP accounts.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdTspSettings = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}/tsp/settings',
    tags: ['TSP'],
    summary: 'Set global dial-in URL for a TSP user',
    description:
      'A global dial-in page can provide a list of global access numbers using which audio conferencing can be conducted. By calling this API, you can set the url for the global dial-in page of a user whose Zoom account has TSP and special TSP with third-party audio conferencing options enabled. <p></p>\n**Scopes:**`tsp:write:admin` `tsp:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
    successStatus: 204,
    successDescription: '**Status Code:** `204` **No Content** <br>\nURL set successfully.',
  })
  .input(
    z.object({
      userId: z.string(),
      audio_url: z
        .string()
        .max(512)
        .meta({
          description:
            'The global dial-in URL for a TSP enabled account. The URL must be valid with a max-length of 512 characters.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdTspTspId = os
  .route({
    method: 'GET',
    path: '/users/{userId}/tsp/{tspId}',
    tags: ['TSP'],
    summary: "Get a user's TSP account",
    description:
      'Each user can have a maximum of two TSP accounts. Use this API to retrieve details of a specific TSP account enabled for a specific user.<br><br>\n**Scopes:** `tsp:read:admin` `tsp:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
    successDescription: '**HTTP Status Code:** `200`<br>\nTSP account retrieved successfully.',
  })
  .input(
    z.object({
      userId: z.string(),
      tspId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2)]),
      ),
    }),
  )
  .output(
    z
      .object({
        conference_code: z
          .string()
          .min(1)
          .max(16)
          .meta({ description: 'Conference code: numeric value, length is less than 16.' }),
        dial_in_numbers: z
          .array(
            z.object({
              code: z.string().max(6).meta({ description: 'Country code.' }).exactOptional(),
              country_label: z
                .string()
                .max(10)
                .meta({ description: 'Country Label, if passed, will display in place of code.' })
                .exactOptional(),
              number: z
                .string()
                .min(1)
                .max(16)
                .meta({ description: 'Dial-in number: length is less than 16.' })
                .exactOptional(),
              type: z
                .enum(['toll', 'tollfree', 'media_link'])
                .meta({
                  description:
                    'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number. <br> `media_link` - Media link phone number. This is used for PSTN integration instead of a paid bridge number.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of dial in numbers.' })
          .exactOptional(),
        id: z.int().meta({ description: 'The ID of the TSP account.' }).exactOptional(),
        leader_pin: z
          .string()
          .min(1)
          .max(16)
          .meta({ description: 'Leader PIN: numeric value, length is less than 16.' }),
        tsp_bridge: z
          .enum(['US_TSP_TB', 'EU_TSP_TB'])
          .meta({ description: 'Telephony bridge' })
          .exactOptional(),
      })
      .meta({ description: 'TSP account of the user.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdTspTspId = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}/tsp/{tspId}',
    tags: ['TSP'],
    summary: "Delete a user's TSP account",
    description:
      "Delete a user's TSP account.<br><br>\n**Scopes:** `tsp:write:admin` `tsp:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n",
    successStatus: 204,
    successDescription: '**Status Code:** `204` **No Content**<br>\nTSP account deleted.',
  })
  .input(
    z.object({
      userId: z.string(),
      tspId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2)]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdTspTspId = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}/tsp/{tspId}',
    tags: ['TSP'],
    summary: 'Update a TSP account',
    description:
      "Update a user's TSP account.<br><br>\n**Scopes:** `tsp:write:admin` `tsp:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n",
    successStatus: 204,
    successDescription: '**HTTP Status Code:**`204` **No Content**<br>\nTSP account updated.',
  })
  .input(
    z.object({
      userId: z.string(),
      tspId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2)]),
      ),
      conference_code: z
        .string()
        .min(1)
        .max(16)
        .meta({ description: 'Conference code: numeric value, length is less than 16.' }),
      dial_in_numbers: z
        .array(
          z.object({
            code: z.string().max(6).meta({ description: 'Country code.' }).exactOptional(),
            country_label: z
              .string()
              .max(10)
              .meta({ description: 'Country Label, if passed, will display in place of code.' })
              .exactOptional(),
            number: z
              .string()
              .min(1)
              .max(16)
              .meta({ description: 'Dial-in number: length is less than 16.' })
              .exactOptional(),
            type: z
              .enum(['toll', 'tollfree', 'media_link'])
              .meta({
                description:
                  'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>`media_link` - Media Link Phone Number. It is used for PSTN integration instead of paid bridge number.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of dial in numbers.' })
        .exactOptional(),
      leader_pin: z
        .string()
        .min(1)
        .max(16)
        .meta({ description: 'Leader PIN: numeric value, length is less than 16.' }),
      tsp_bridge: z
        .enum(['US_TSP_TB', 'EU_TSP_TB'])
        .meta({ description: 'Telephony bridge' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdWebinarTemplates = os
  .route({
    method: 'GET',
    path: '/users/{userId}/webinar_templates',
    tags: ['Webinars'],
    summary: 'List webinar templates',
    description:
      "When you schedule a webinar, you can save the settings for that webinar as a template for scheduling future webinars. <br><br>Use this API to list a user's existing [Webinar templates'](https://support.zoom.us/hc/en-us/articles/115001079746-Webinar-Templates) information.\n\n**Prerequisites:**\n* Pro or a higher account with Webinar plan enabled.",
    successDescription:
      '**HTTP Status Code:** `200` **OK** <br>\nList of existing templates returned.',
  })
  .input(z.object({ userId: z.string() }))
  .output(
    z.object({
      templates: z
        .array(
          z.object({
            id: z
              .string()
              .meta({
                description:
                  'Unique identifier of the template. If you would like to use this template while scheduling a webinar, you can provide the value of this field in `template_id` field of [Create a Webinar](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) API.',
              })
              .exactOptional(),
            name: z.string().meta({ description: 'Name of the template.' }).exactOptional(),
          }),
        )
        .exactOptional(),
      total_records: z
        .int()
        .meta({ description: 'Total number of records returned.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdWebinars = os
  .route({
    method: 'GET',
    path: '/users/{userId}/webinars',
    tags: ['Webinars'],
    summary: 'List webinars',
    description:
      'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees.<br> Use this API to list all the webinars that are scheduled by or on-behalf a user (Webinar host).<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br> <br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n**Prerequisites:**\n* Pro or higher plan with a Webinar Add-on.',
    successDescription: '**HTTP Status Code:** `200`<br>\nList of webinar objects returned.',
  })
  .input(
    z.object({
      userId: z.string(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      page_number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        z
          .object({
            next_page_token: z
              .string()
              .meta({
                description:
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
              })
              .exactOptional(),
            page_count: z
              .int()
              .meta({ description: 'The number of pages returned for the request made.' })
              .exactOptional(),
            page_number: z
              .int()
              .default(1)
              .meta({
                description:
                  '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
              })
              .exactOptional(),
            page_size: z
              .int()
              .max(300)
              .default(30)
              .meta({ description: 'The number of records returned with a single API call.' })
              .exactOptional(),
            total_records: z
              .int()
              .meta({ description: 'The total number of all the records available across pages.' })
              .exactOptional(),
          })
          .meta({ description: 'Pagination Object.' }),
        z.object({
          webinars: z
            .array(
              z.object({
                agenda: z
                  .string()
                  .meta({
                    description:
                      'Webinar Description. The length of agenda gets truncated to 250 characters when you list all webinars for a user. To view the complete agenda, retrieve details for a single webinar [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar).',
                  })
                  .exactOptional(),
                created_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Time of webinar creation.' })
                  .exactOptional(),
                duration: z.int().meta({ description: 'Meeting duration.' }).exactOptional(),
                host_id: z
                  .string()
                  .meta({ description: 'ID of the host of the webinar.' })
                  .exactOptional(),
                id: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                  })
                  .exactOptional(),
                join_url: z
                  .string()
                  .meta({
                    description:
                      'Join URL of the webinar (using which others can join the webinar).',
                  })
                  .exactOptional(),
                start_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Scheduled start time of the Webinar.' })
                  .exactOptional(),
                timezone: z
                  .string()
                  .meta({
                    description:
                      '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) for the Webinar.',
                  })
                  .exactOptional(),
                topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                  })
                  .exactOptional(),
                uuid: z
                  .string()
                  .meta({
                    description:
                      'Unique identifier of a Webinar. Each webinar instance will generate its own UUID. Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'List of webinar objects.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of webinars.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdWebinars = os
  .route({
    method: 'POST',
    path: '/users/{userId}/webinars',
    tags: ['Webinars'],
    summary: 'Create a webinar',
    description:
      'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees.<br>Use this API to schedule a Webinar for a user (host).<br><br> \n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Pro or higher plan with a Webinar Add-on.',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201`<br>\nWebinar created.',
  })
  .input(z.object({ userId: z.string() }))
  .output(
    z.intersection(
      z.object({
        host_email: z
          .email()
          .meta({ description: 'Email address of the meeting host.' })
          .exactOptional(),
        host_id: z
          .string()
          .meta({ description: 'ID of the user set as host of the webinar.' })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
          })
          .exactOptional(),
        registrants_confirmation_email: z
          .boolean()
          .meta({
            description:
              'Specify whether or not registrants of this Webinar should receieve confirmation emails.',
          })
          .exactOptional(),
        template_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the Webinar template. Use this field only if you would like to [schedule the webinar using an existing template](https://support.zoom.us/hc/en-us/articles/115001079746-Webinar-Templates#schedule). The value of this field can be retrieved from [List Webinar Templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/listwebinartemplates) API.\nYou must provide the user ID of the host instead of the email address in the `userId` path parameter in order to use a template for scheduling a Webinar.',
          })
          .exactOptional(),
        uuid: z
          .string()
          .meta({
            description:
              'Unique identifier of a Webinar. Each Webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
          })
          .exactOptional(),
      }),
      z
        .object({
          agenda: z.string().meta({ description: 'Webinar agenda.' }).exactOptional(),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Create time.' })
            .exactOptional(),
          duration: z.int().meta({ description: 'Webinar duration.' }).exactOptional(),
          join_url: z
            .string()
            .meta({
              description:
                'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
            })
            .exactOptional(),
          occurrences: z
            .array(
              z
                .object({
                  duration: z.int().meta({ description: 'Duration.' }).exactOptional(),
                  occurrence_id: z
                    .string()
                    .meta({
                      description:
                        'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                    })
                    .exactOptional(),
                  start_time: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Start time.' })
                    .exactOptional(),
                  status: z.string().meta({ description: 'Occurrence status.' }).exactOptional(),
                })
                .meta({
                  description:
                    'Occurence object. This object is only returned for Recurring Webinars.',
                }),
            )
            .meta({ description: 'Array of occurrence objects.' })
            .exactOptional(),
          password: z
            .string()
            .max(10)
            .meta({
              description:
                'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
            })
            .exactOptional(),
          recurrence: z
            .object({
              end_date_time: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                })
                .exactOptional(),
              end_times: z
                .int()
                .max(365)
                .default(1)
                .meta({
                  description:
                    'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                })
                .exactOptional(),
              monthly_day: z
                .int()
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                })
                .exactOptional(),
              monthly_week: z
                .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                })
                .exactOptional(),
              monthly_week_day: z
                .union([
                  z.literal(1),
                  z.literal(2),
                  z.literal(3),
                  z.literal(4),
                  z.literal(5),
                  z.literal(6),
                  z.literal(7),
                ])
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                })
                .exactOptional(),
              repeat_interval: z
                .int()
                .meta({
                  description:
                    'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                })
                .exactOptional(),
              type: z
                .union([z.literal(1), z.literal(2), z.literal(3)])
                .meta({
                  description:
                    'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                }),
              weekly_days: z
                .string()
                .meta({
                  description:
                    'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
            })
            .exactOptional(),
          settings: z
            .object({
              allow_multiple_devices: z
                .boolean()
                .meta({ description: 'Allow attendees to join from multiple devices.' })
                .exactOptional(),
              alternative_hosts: z
                .string()
                .meta({
                  description:
                    'Alternative host emails or IDs. Multiple values separated by comma.',
                })
                .exactOptional(),
              approval_type: z
                .union([z.literal(0), z.literal(1), z.literal(2)])
                .default(2)
                .meta({
                  description:
                    '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                })
                .exactOptional(),
              attendees_and_panelists_reminder_email_notification: z
                .object({
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                    })
                    .exactOptional(),
                  type: z
                    .union([
                      z.literal(0),
                      z.literal(1),
                      z.literal(2),
                      z.literal(3),
                      z.literal(4),
                      z.literal(5),
                      z.literal(6),
                      z.literal(7),
                    ])
                    .meta({
                      description:
                        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Send reminder email to attendees and panelists.' })
                .exactOptional(),
              audio: z
                .enum(['both', 'telephony', 'voip'])
                .default('both')
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the webinar.',
                })
                .exactOptional(),
              authentication_domains: z
                .string()
                .meta({
                  description:
                    'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                })
                .exactOptional(),
              authentication_name: z
                .string()
                .meta({
                  description:
                    'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                })
                .exactOptional(),
              authentication_option: z
                .string()
                .meta({ description: 'Webinar authentication option id.' })
                .exactOptional(),
              auto_recording: z
                .enum(['local', 'cloud', 'none'])
                .default('none')
                .meta({
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                })
                .exactOptional(),
              close_registration: z
                .boolean()
                .meta({ description: 'Close registration after event date.' })
                .exactOptional(),
              contact_email: z
                .string()
                .meta({ description: 'Contact email for registration' })
                .exactOptional(),
              contact_name: z
                .string()
                .meta({ description: 'Contact name for registration' })
                .exactOptional(),
              email_language: z
                .string()
                .meta({
                  description:
                    'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                })
                .exactOptional(),
              enforce_login: z
                .boolean()
                .meta({
                  description:
                    'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                })
                .exactOptional(),
              enforce_login_domains: z
                .string()
                .meta({
                  description:
                    'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                })
                .exactOptional(),
              follow_up_absentees_email_notification: z
                .object({
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                    })
                    .exactOptional(),
                  type: z
                    .union([
                      z.literal(0),
                      z.literal(1),
                      z.literal(2),
                      z.literal(3),
                      z.literal(4),
                      z.literal(5),
                      z.literal(6),
                      z.literal(7),
                    ])
                    .meta({
                      description:
                        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Send follow-up email to absentees.' })
                .exactOptional(),
              follow_up_attendees_email_notification: z
                .object({
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                    })
                    .exactOptional(),
                  type: z
                    .union([
                      z.literal(0),
                      z.literal(1),
                      z.literal(2),
                      z.literal(3),
                      z.literal(4),
                      z.literal(5),
                      z.literal(6),
                      z.literal(7),
                    ])
                    .meta({
                      description:
                        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Send follow-up email to attendees.' })
                .exactOptional(),
              global_dial_in_countries: z
                .array(z.string())
                .meta({ description: 'List of global dial-in countries' })
                .exactOptional(),
              hd_video: z
                .boolean()
                .default(false)
                .meta({ description: 'Default to HD video.' })
                .exactOptional(),
              host_video: z
                .boolean()
                .meta({ description: 'Start video when host joins webinar.' })
                .exactOptional(),
              meeting_authentication: z
                .boolean()
                .meta({ description: '`true`- Only authenticated users can join Webinar.' })
                .exactOptional(),
              notify_registrants: z
                .boolean()
                .meta({
                  description:
                    'Send notification email to registrants when the host updates a webinar.',
                })
                .exactOptional(),
              on_demand: z
                .boolean()
                .default(false)
                .meta({ description: 'Make the webinar on-demand' })
                .exactOptional(),
              panelists_invitation_email_notification: z
                .boolean()
                .meta({
                  description:
                    '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                })
                .exactOptional(),
              panelists_video: z
                .boolean()
                .meta({ description: 'Start video when panelists join webinar.' })
                .exactOptional(),
              post_webinar_survey: z
                .boolean()
                .meta({
                  description:
                    "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                })
                .exactOptional(),
              practice_session: z
                .boolean()
                .default(false)
                .meta({ description: 'Enable practice session.' })
                .exactOptional(),
              question_and_answer: z
                .object({
                  allow_anonymous_questions: z
                    .boolean()
                    .meta({
                      description:
                        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                    })
                    .exactOptional(),
                  answer_questions: z
                    .enum(['only', 'all'])
                    .meta({
                      description:
                        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                    })
                    .exactOptional(),
                  attendees_can_comment: z
                    .boolean()
                    .meta({
                      description:
                        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                    })
                    .exactOptional(),
                  attendees_can_upvote: z
                    .boolean()
                    .meta({
                      description:
                        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                    })
                    .exactOptional(),
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                })
                .exactOptional(),
              registrants_confirmation_email: z
                .boolean()
                .meta({ description: 'Send confirmation email to registrants' })
                .exactOptional(),
              registrants_email_notification: z
                .boolean()
                .meta({
                  description:
                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                })
                .exactOptional(),
              registrants_restrict_number: z
                .int()
                .min(0)
                .max(20000)
                .default(0)
                .meta({
                  description:
                    'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                })
                .exactOptional(),
              registration_type: z
                .union([z.literal(1), z.literal(2), z.literal(3)])
                .default(1)
                .meta({
                  description:
                    'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                })
                .exactOptional(),
              show_share_button: z
                .boolean()
                .meta({ description: 'Show social share buttons on the registration page.' })
                .exactOptional(),
              survey_url: z
                .string()
                .meta({ description: 'Survey url for post webinar survey' })
                .exactOptional(),
            })
            .meta({ description: 'Webinar settings.' })
            .exactOptional(),
          start_time: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Webinar start time in GMT/UTC.' })
            .exactOptional(),
          start_url: z
            .string()
            .meta({
              description:
                '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
            })
            .exactOptional(),
          timezone: z
            .string()
            .meta({ description: 'Time zone to format start_time.' })
            .exactOptional(),
          topic: z.string().max(200).meta({ description: 'Webinar topic.' }).exactOptional(),
          tracking_fields: z
            .array(
              z.object({
                field: z.string().meta({ description: 'Tracking fields type' }).exactOptional(),
                value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
              }),
            )
            .meta({ description: 'Tracking fields' })
            .exactOptional(),
          type: z
            .union([z.literal(5), z.literal(6), z.literal(9)])
            .default(5)
            .meta({
              description:
                'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Webinar object.' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
