import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        page_number: v.optional(v.pipe(v.number(), v.integer()), 1),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.pipe(
            v.object({
              next_page_token: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                  ),
                ),
              ),
              page_count: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of pages returned for the request made.'),
                ),
              ),
              page_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 1),
                v.description(
                  '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                ),
              ),
              page_size: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                v.description('The number of records returned with a single API call.'),
              ),
              total_records: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The total number of all the records available across pages.'),
                ),
              ),
            }),
            v.description('Pagination Object.'),
          ),
          v.pipe(
            v.partial(
              v.object({
                accounts: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        account_name: v.pipe(v.string(), v.description('Account name.')),
                        account_number: v.pipe(
                          v.string(),
                          v.description('Account Number of the account.'),
                        ),
                        account_type: v.pipe(v.string(), v.description('Account type.')),
                        created_at: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('Account creation date and time.'),
                        ),
                        id: v.pipe(v.string(), v.description('Account ID.')),
                        owner_email: v.pipe(
                          v.string(),
                          v.description('Account owner email.'),
                          v.metadata({ examples: ['john.doe@zoom.us'] }),
                        ),
                        seats: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Account seats.'),
                        ),
                        subscription_end_time: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('Account subscription end date and time.'),
                        ),
                        subscription_start_time: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('Account subscription start date and time.'),
                        ),
                      }),
                    ),
                  ),
                  v.description('List of Account objects.'),
                ),
              }),
            ),
            v.description('Account object in the account list.'),
          ),
        ]),
        v.description('List of Accounts.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(
      v.pipe(
        v.object({
          account_name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(64)),
              v.description(
                'Name of the account. If you do not provide a value for this field, by default, the value will be set as a concatenation of "first_name" and "last_name". ',
              ),
            ),
          ),
          email: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description("User's email address."),
          ),
          first_name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description("User's first name."),
          ),
          last_name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description("User's last name."),
          ),
          options: v.optional(
            v.pipe(
              v.object({
                billing_auto_renew: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Toggle whether automatic billing renewal is on or off.'),
                  ),
                ),
                meeting_connector_list: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
                    ),
                  ),
                ),
                pay_mode: v.pipe(
                  v.optional(v.picklist(['master', 'sub']), 'master'),
                  v.description(
                    'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
                  ),
                ),
                room_connector_list: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
                    ),
                  ),
                ),
                share_mc: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
                  ),
                ),
                share_rc: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
                  ),
                ),
              }),
              v.description('Account options object.'),
            ),
          ),
          password: v.pipe(
            v.string(),
            v.description(
              "User's password.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
            ),
          ),
        }),
        v.description(
          "The account object represents an account on Zoom. The account owner is the user who created the account or had an account created for them. You can read more about the Zoom account structure <a href='https://medium.com/zoom-developer-blog/a-brief-look-at-zoom-account-structures-1d19c745bf8a' target='_blank'>here</a>.",
        ),
      ),
    )
    .output(
      v.partial(
        v.object({
          created_at: v.pipe(v.string(), v.description('Account created date time.')),
          id: v.pipe(v.string(), v.description('Account ID.')),
          owner_email: v.pipe(v.string(), v.description('Account owner email.')),
          owner_id: v.pipe(v.string(), v.description('Account owner ID.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(
      v.partial(
        v.object({
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Account creation date and time.'),
          ),
          id: v.pipe(v.string(), v.description('Account ID.')),
          options: v.pipe(
            v.object({
              billing_auto_renew: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Toggle whether automatic billing renewal is on or off.'),
                ),
              ),
              meeting_connector_list: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
                  ),
                ),
              ),
              pay_mode: v.pipe(
                v.optional(v.picklist(['master', 'sub']), 'master'),
                v.description(
                  'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
                ),
              ),
              room_connector_list: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
                  ),
                ),
              ),
              share_mc: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
                ),
              ),
              share_rc: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
                ),
              ),
            }),
            v.description('Account options object.'),
          ),
          owner_email: v.pipe(v.string(), v.description('Account owner email.')),
          owner_id: v.pipe(v.string(), v.description('Account owner ID.')),
          vanity_url: v.pipe(v.string(), v.description('Account Vanity URL')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountId: t.procedure.input(v.object({ accountId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountsAccountIdBilling: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(
      v.pipe(
        v.object({
          address: v.pipe(v.string(), v.description("Billing Contact's address.")),
          apt: v.optional(v.pipe(v.string(), v.description("Billing Contact's apartment/suite."))),
          city: v.pipe(v.string(), v.description("Billing Contact's city.")),
          country: v.pipe(
            v.string(),
            v.description(
              "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
            ),
          ),
          email: v.pipe(v.string(), v.description("Billing Contact's email address.")),
          first_name: v.pipe(v.string(), v.description("Billing Contact's first name.")),
          last_name: v.pipe(v.string(), v.description("Billing Contact's last name.")),
          phone_number: v.pipe(v.string(), v.description("Billing Contact's phone number.")),
          state: v.pipe(v.string(), v.description("Billing Contact's state.")),
          zip: v.pipe(v.string(), v.description("Billing Contact's zip/postal code.")),
        }),
        v.description('Billing Contact object.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdBilling: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        address: v.optional(v.pipe(v.string(), v.description("Billing Contact's address."))),
        apt: v.optional(v.pipe(v.string(), v.description("Billing Contact's apartment/suite."))),
        city: v.optional(v.pipe(v.string(), v.description("Billing Contact's city."))),
        country: v.optional(v.pipe(v.string(), v.description("Billing Contact's country."))),
        email: v.optional(v.pipe(v.string(), v.description("Billing Contact's email address."))),
        first_name: v.optional(v.pipe(v.string(), v.description("Billing Contact's first name."))),
        last_name: v.optional(v.pipe(v.string(), v.description("Billing Contact's last name."))),
        phone_number: v.optional(
          v.pipe(v.string(), v.description("Billing Contact's phone number.")),
        ),
        state: v.optional(v.pipe(v.string(), v.description("Billing Contact's state."))),
        zip: v.optional(v.pipe(v.string(), v.description("Billing Contact's zip/postal code."))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBillingInvoices: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          currency: v.pipe(v.string(), v.description('Currency used in the invoice.')),
          invoices: v.array(
            v.object({
              balance: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The remaining balance of the invoice after all payments, adjustments, and refunds are applied.\n\n',
                  ),
                ),
              ),
              due_date: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The date by which the payment for this invoice is due.\n\n'),
                ),
              ),
              id: v.optional(
                v.pipe(v.string(), v.description('Unique identifier of the invoice.')),
              ),
              invoice_date: v.optional(
                v.pipe(v.string(), v.description('The date when the invoice was generated.\n')),
              ),
              invoice_number: v.optional(v.pipe(v.string(), v.description('Invoice number.'))),
              status: v.pipe(
                v.optional(v.string(), '"Draft"'),
                v.description('Status of the invoice.'),
              ),
              target_date: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'This date is used to determine which charges are to be billed. All charges that are to be billed on this date or prior will be included in the invoice.\n',
                  ),
                ),
              ),
              tax_amount: v.optional(v.pipe(v.number(), v.description('Tax amount.'))),
              total_amount: v.optional(v.pipe(v.number(), v.description('Total invoice amount.'))),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBillingInvoicesInvoiceId: t.procedure
    .input(v.object({ accountId: v.string(), invoiceId: v.string() }))
    .output(
      v.object({
        balance: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The remaining balance of the invoice after all payments, adjustments, and refunds are applied.\n\n',
            ),
          ),
        ),
        currency: v.optional(v.pipe(v.string(), v.description('Billing currency.'))),
        due_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The date by which the payment for this invoice is due.\n\n'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Unique identifier of the invoice.'))),
        invoice_date: v.optional(
          v.pipe(v.string(), v.description('The date when the invoice was generated.\n')),
        ),
        invoice_items: v.optional(
          v.array(
            v.partial(
              v.object({
                charge_name: v.pipe(v.string(), v.description('Description for the charge.')),
                charge_number: v.pipe(v.string(), v.description('Identifier for the charge.')),
                charge_type: v.pipe(v.string(), v.description('Charge type.')),
                end_date: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description('Billing end date.'),
                ),
                quantity: v.pipe(v.pipe(v.number(), v.integer()), v.description('Quantity.')),
                start_date: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description('Billing start date.'),
                ),
                tax_amount: v.pipe(v.number(), v.description('Tax amount.')),
                total_amount: v.pipe(v.number(), v.description('Total amount.')),
              }),
            ),
          ),
        ),
        invoice_number: v.optional(v.pipe(v.string(), v.description('Invoice number.'))),
        status: v.pipe(v.optional(v.string(), '"Draft"'), v.description('Status of the invoice.')),
        target_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This date is used to determine which charges are to be billed. All charges that are to be billed on this date or prior will be included in the invoice.\n',
            ),
          ),
        ),
        tax_amount: v.optional(v.pipe(v.number(), v.description('Tax amount.'))),
        total_amount: v.optional(v.pipe(v.number(), v.description('Total invoice amount.'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdLockSettings: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        option: v.optional(v.string()),
        custom_query_fields: v.optional(v.string()),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            email_notification: v.partial(
              v.object({
                alternative_host_reminder: v.pipe(
                  v.boolean(),
                  v.description('Notify the alternative host who is set or removed.'),
                ),
                cancel_meeting_reminder: v.pipe(
                  v.boolean(),
                  v.description('Notify host and participants when the meeting is cancelled.'),
                ),
                cloud_recording_available_reminder: v.pipe(
                  v.boolean(),
                  v.description('Notify host when cloud recording is available.'),
                ),
                jbh_reminder: v.pipe(
                  v.boolean(),
                  v.description('Notify host when participants join the meeting before them.'),
                ),
                schedule_for_host_reminder: v.pipe(
                  v.boolean(),
                  v.description(
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                  ),
                ),
              }),
            ),
            in_meeting: v.object({
              alert_guest_join: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                  ),
                ),
              ),
              allow_show_zoom_windows: v.optional(
                v.pipe(v.boolean(), v.description('Show Zoom windows during screen share.')),
              ),
              annotation: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow participants to use annotation tools to add information to shared screens.',
                  ),
                ),
              ),
              anonymous_question_answer: v.optional(v.pipe(v.boolean(), v.description(''))),
              attendee_on_hold: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                ),
              ),
              auto_answer: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                  ),
                ),
              ),
              auto_saving_chat: v.optional(
                v.pipe(v.boolean(), v.description('Automatically save all in-meeting chats.')),
              ),
              breakout_room: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow host to split meeting participants into separate, smaller rooms.',
                  ),
                ),
              ),
              chat: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow meeting participants to send chat message visible to all participants.',
                  ),
                ),
              ),
              closed_caption: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                  ),
                ),
              ),
              co_host: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                  ),
                ),
              ),
              custom_data_center_regions: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by the account.',
                  ),
                ),
              ),
              dscp_marking: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable DSCP marking for signaling and media packets. (Default is 56 for audio, 40 for video, and 40 for signaling.) ',
                  ),
                ),
              ),
              e2e_encryption: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Require that all meetings are encrypted using AES.'),
                ),
              ),
              entry_exit_chime: v.optional(
                v.pipe(v.string(), v.description('Play sound when participants join or leave.')),
              ),
              far_end_camera_control: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow another user to take control of the camera during a meeting.',
                  ),
                ),
              ),
              feedback: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable users to provide feedback to Zoom at the end of the meeting.',
                  ),
                ),
              ),
              file_transfer: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for all users on the account or not.',
                  ),
                ),
              ),
              group_hd: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable higher quality video for host and participants. This will require more bandwidth.',
                  ),
                ),
              ),
              original_audio: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Allow users to select original sound during a meeting.'),
                ),
              ),
              polling: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                  ),
                ),
              ),
              post_meeting_feedback: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Display end-of-meeting experience feedback survey.'),
                ),
              ),
              private_chat: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow meeting participants to send a private 1:1 message to another participant.',
                  ),
                ),
              ),
              remote_control: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'During screen sharing, allow the person who is sharing to let others control the shared content.',
                  ),
                ),
              ),
              request_permission_to_unmute: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option is enabled and locked for the account or not.',
                  ),
                ),
              ),
              screen_sharing: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow host and participants to share their screen or content during meetings.',
                  ),
                ),
              ),
              sending_default_email_invites: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Allow users to invite participants by email only by default.'),
                ),
              ),
              show_meeting_control_toolbar: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Always show meeting controls during a meeting.'),
                ),
              ),
              stereo_audio: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Allow users to select stereo audio during a meeting.'),
                ),
              ),
              use_html_format_email: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                  ),
                ),
              ),
              virtual_background: v.optional(
                v.pipe(v.boolean(), v.description('Enable virtual background.')),
              ),
              webinar_question_answer: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow attendees to ask questions for the host and panelists to answer in the webinar.',
                  ),
                ),
              ),
              whiteboard: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow participants to share a whiteboard that includes annotation tools.',
                  ),
                ),
              ),
            }),
            recording: v.partial(
              v.object({
                account_user_access_recording: v.pipe(
                  v.boolean(),
                  v.description('Make cloud recordings accessible to account members only.'),
                ),
                auto_delete_cmr: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                  ),
                ),
                auto_recording: v.pipe(
                  v.string(),
                  v.description('Record meetings automatically as they start.'),
                ),
                cloud_recording: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow hosts to record and save the meeting / webinar in the cloud.',
                  ),
                ),
                cloud_recording_download: v.pipe(
                  v.boolean(),
                  v.description('Allow anyone with a link to the cloud recording to download.'),
                ),
                host_delete_cloud_recording: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                  ),
                ),
                ip_address_access_control: v.pipe(
                  v.partial(
                    v.object({
                      enable: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                        ),
                      ),
                      ip_addresses_or_ranges: v.pipe(
                        v.string(),
                        v.description(
                          'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Setting to allow cloud recording access only from specific IP address ranges.\n',
                  ),
                ),
                local_recording: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow hosts and participants to record the meeting to a local file.',
                  ),
                ),
                prevent_host_access_recording: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                  ),
                ),
                recording_authentication: v.pipe(
                  v.string(),
                  v.description('Only authenticated users can view cloud recordings'),
                ),
              }),
            ),
            schedule_meeting: v.partial(
              v.object({
                audio_type: v.pipe(
                  v.boolean(),
                  v.description(
                    'Determine how participants can join the audio portion of the meeting.',
                  ),
                ),
                embed_password_in_join_link: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                  ),
                ),
                enforce_login: v.pipe(
                  v.boolean(),
                  v.description('Allow only signed-in users to join meetings.\n'),
                ),
                enforce_login_domains: v.pipe(
                  v.string(),
                  v.description('Specify the domains from which users can join a meeting.\n'),
                ),
                enforce_login_with_domains: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow only signed-in users with specified domains to join meetings.\n',
                  ),
                ),
                host_video: v.pipe(
                  v.boolean(),
                  v.description('Start meetings with host video on.'),
                ),
                join_before_host: v.pipe(
                  v.boolean(),
                  v.description('Allow participants to join the meeting before the host arrives'),
                ),
                meeting_authentication: v.pipe(
                  v.boolean(),
                  v.description('Only authenticated users can join meetings'),
                ),
                not_store_meeting_topic: v.pipe(
                  v.boolean(),
                  v.description(
                    'Hide actual meeting topic and display "Zoom Meeting" for your scheduled meetings',
                  ),
                ),
                participant_video: v.pipe(
                  v.boolean(),
                  v.description('Start meetings with participant video on.'),
                ),
                require_password_for_instant_meetings: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                  ),
                ),
                require_password_for_pmi_meetings: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require participants to enter password for PMI meetings. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                  ),
                ),
                require_password_for_scheduling_new_meetings: v.pipe(
                  v.boolean(),
                  v.description(
                    'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                  ),
                ),
              }),
            ),
            telephony: v.partial(
              v.object({
                telephony_regions: v.boolean(),
                third_party_audio: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow users to join the meeting using the existing 3rd party audio configuration.',
                  ),
                ),
              }),
            ),
            tsp: v.partial(
              v.object({
                call_out: v.pipe(v.boolean(), v.description('')),
                show_international_numbers_link: v.pipe(v.boolean(), v.description('')),
              }),
            ),
          }),
        ),
        v.partial(
          v.object({
            meeting_security: v.partial(
              v.object({
                auto_security: v.pipe(
                  v.boolean(),
                  v.description(
                    '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                  ),
                ),
                embed_password_in_join_link: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                  ),
                ),
                encryption_type: v.pipe(
                  v.picklist(['enhanced_encryption', 'e2ee']),
                  v.description(
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  ),
                ),
                end_to_end_encrypted_meetings: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                  ),
                ),
                meeting_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                  ),
                ),
                meeting_password_requirement: v.pipe(
                  v.partial(
                    v.object({
                      consecutive_characters_length: v.union([
                        v.literal(0),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                        v.literal(8),
                      ]),
                      have_letter: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                        ),
                      ),
                      have_number: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                        ),
                      ),
                      have_special_character: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                        ),
                      ),
                      have_upper_and_lower_characters: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                        ),
                      ),
                      length: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The minimum length that the meeting/webinar passcode needs to have.',
                        ),
                      ),
                      only_allow_numeric: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must only contain numbers and no other characters.',
                        ),
                      ),
                      weak_enhance_detection: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, users will be informed if the provided passcode is weak.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                  ),
                ),
                phone_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                  ),
                ),
                pmi_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                  ),
                ),
                require_password_for_scheduled_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require a passcode for meetings which have already been scheduled.\n',
                  ),
                ),
                require_password_for_scheduled_webinar: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require a passcode for webinars which have already been scheduled.\n',
                  ),
                ),
                waiting_room: v.pipe(
                  v.boolean(),
                  v.description(
                    'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                  ),
                ),
                waiting_room_settings: v.pipe(
                  v.partial(
                    v.object({
                      participants_to_place_in_waiting_room: v.pipe(
                        v.union([v.literal(0), v.literal(1), v.literal(2)]),
                        v.description(
                          '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                        ),
                      ),
                      users_who_can_admit_participants_from_waiting_room: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                        ),
                      ),
                      whitelisted_domains_for_waiting_room: v.pipe(
                        v.string(),
                        v.description(
                          'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                        ),
                      ),
                    }),
                  ),
                  v.description('Specify the settings to be applied if waiting room is enabled.'),
                ),
                webinar_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                  ),
                ),
              }),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdLockSettings: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        body: v.union([
          v.partial(
            v.object({
              email_notification: v.partial(
                v.object({
                  alternative_host_reminder: v.pipe(
                    v.boolean(),
                    v.description('Notify the alternative host who is set or removed.'),
                  ),
                  cancel_meeting_reminder: v.pipe(
                    v.boolean(),
                    v.description('Notify host and participants when the meeting is cancelled.'),
                  ),
                  cloud_recording_available_reminder: v.pipe(
                    v.boolean(),
                    v.description('Notify host when cloud recording is available.'),
                  ),
                  jbh_reminder: v.pipe(
                    v.boolean(),
                    v.description('Notify host when participants join the meeting before them.'),
                  ),
                  schedule_for_host_reminder: v.pipe(
                    v.boolean(),
                    v.description(
                      'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                    ),
                  ),
                }),
              ),
              in_meeting: v.object({
                alert_guest_join: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                    ),
                  ),
                ),
                allow_show_zoom_windows: v.optional(
                  v.pipe(v.boolean(), v.description('Show Zoom windows during screen share.')),
                ),
                annotation: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow participants to use annotation tools to add information to shared screens.',
                    ),
                  ),
                ),
                anonymous_question_answer: v.optional(v.pipe(v.boolean(), v.description(''))),
                attendee_on_hold: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                  ),
                ),
                auto_answer: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                    ),
                  ),
                ),
                auto_saving_chat: v.optional(
                  v.pipe(v.boolean(), v.description('Automatically save all in-meeting chats.')),
                ),
                breakout_room: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow host to split meeting participants into separate, smaller rooms.',
                    ),
                  ),
                ),
                chat: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow meeting participants to send chat message visible to all participants.',
                    ),
                  ),
                ),
                closed_caption: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                    ),
                  ),
                ),
                co_host: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                    ),
                  ),
                ),
                custom_data_center_regions: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field in the account settings. If set to `false`, the regions cannot be customized and the default regions will be used.',
                    ),
                  ),
                ),
                dscp_marking: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Allow users to select stereo audio during a meeting.'),
                  ),
                ),
                e2e_encryption: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Require that all meetings are encrypted using AES.'),
                  ),
                ),
                entry_exit_chime: v.optional(
                  v.pipe(v.string(), v.description('Play sound when participants join or leave.')),
                ),
                far_end_camera_control: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow another user to take control of the camera during a meeting.',
                    ),
                  ),
                ),
                feedback: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Enable users to provide feedback to Zoom at the end of the meeting.',
                    ),
                  ),
                ),
                file_transfer: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for all users on the account or not.',
                    ),
                  ),
                ),
                group_hd: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Enable higher quality video for host and participants. This will require more bandwidth.',
                    ),
                  ),
                ),
                original_audio: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Allow users to select original sound during a meeting.'),
                  ),
                ),
                polling: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                    ),
                  ),
                ),
                post_meeting_feedback: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Display end-of-meeting experience feedback survey.'),
                  ),
                ),
                private_chat: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow meeting participants to send a private 1:1 message to another participant.',
                    ),
                  ),
                ),
                remote_control: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'During screen sharing, allow the person who is sharing to let others control the shared content.',
                    ),
                  ),
                ),
                request_permission_to_unmute: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled and locked for the account or not.',
                    ),
                  ),
                ),
                screen_sharing: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow host and participants to share their screen or content during meetings.',
                    ),
                  ),
                ),
                sending_default_email_invites: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Allow users to invite participants by email only by default.'),
                  ),
                ),
                show_meeting_control_toolbar: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Always show meeting controls during a meeting.'),
                  ),
                ),
                stereo_audio: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Allow users to select stereo audio during a meeting.'),
                  ),
                ),
                use_html_format_email: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                    ),
                  ),
                ),
                virtual_background: v.optional(
                  v.pipe(v.boolean(), v.description('Enable virtual background.')),
                ),
                webinar_question_answer: v.optional(v.pipe(v.boolean(), v.description(''))),
                whiteboard: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow participants to share a whiteboard that includes annotation tools.',
                    ),
                  ),
                ),
              }),
              recording: v.partial(
                v.object({
                  account_user_access_recording: v.pipe(
                    v.boolean(),
                    v.description('Make cloud recordings accessible to account members only.'),
                  ),
                  auto_delete_cmr: v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                    ),
                  ),
                  auto_recording: v.pipe(
                    v.string(),
                    v.description('Record meetings automatically as they start.'),
                  ),
                  cloud_recording: v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow hosts to record and save the meeting / webinar in the cloud.',
                    ),
                  ),
                  cloud_recording_download: v.pipe(
                    v.boolean(),
                    v.description('Allow anyone with a link to the cloud recording to download.'),
                  ),
                  host_delete_cloud_recording: v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                    ),
                  ),
                  ip_address_access_control: v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                          ),
                        ),
                        ip_addresses_or_ranges: v.pipe(
                          v.string(),
                          v.description(
                            'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Setting to allow cloud recording access only from specific IP address ranges.\n',
                    ),
                  ),
                  local_recording: v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow hosts and participants to record the meeting to a local file.',
                    ),
                  ),
                  prevent_host_access_recording: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                    ),
                  ),
                  recording_authentication: v.string(),
                }),
              ),
              schedule_meeting: v.partial(
                v.object({
                  audio_type: v.pipe(
                    v.boolean(),
                    v.description(
                      'Determine how participants can join the audio portion of the meeting.',
                    ),
                  ),
                  embed_password_in_join_link: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                    ),
                  ),
                  enforce_login: v.pipe(
                    v.boolean(),
                    v.description(
                      'Participants must always sign in before joining the scheduled meeting.',
                    ),
                  ),
                  enforce_login_domains: v.string(),
                  enforce_login_with_domains: v.boolean(),
                  host_video: v.pipe(
                    v.boolean(),
                    v.description('Start meetings with host video on.'),
                  ),
                  join_before_host: v.pipe(
                    v.boolean(),
                    v.description('Allow participants to join the meeting before the host arrives'),
                  ),
                  meeting_authentication: v.boolean(),
                  not_store_meeting_topic: v.boolean(),
                  participant_video: v.pipe(
                    v.boolean(),
                    v.description('Start meetings with participant video on.'),
                  ),
                  personal_meeting: v.pipe(
                    v.boolean(),
                    v.description(
                      'Turn the lock setting on or off for the **Enable Personal Meeting ID** setting for an entire account.<br><br>\n`true`: Turn the **"Enable Personal Meeting ID"** setting **on** for all users in the account. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Turn **off** the **"Enable Personal Meeting ID"** setting. **If this setting is [disabled](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link?flash_digest=eb7ac62d8c7fb4daf285916e3e15d87537806133#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a), meetings that were scheduled with PMI by the users in the account will be invalid. Users will have to update previously scheduled PMI meetings.**<br><br>\nFor Zoom Phone only: If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                    ),
                  ),
                  require_password_for_instant_meetings: v.pipe(
                    v.boolean(),
                    v.description(
                      'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                    ),
                  ),
                  require_password_for_pmi_meetings: v.pipe(
                    v.boolean(),
                    v.description(
                      'Require participants to enter password for PMI meetings. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                    ),
                  ),
                  require_password_for_scheduling_new_meetings: v.pipe(
                    v.boolean(),
                    v.description(
                      'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                    ),
                  ),
                }),
              ),
              telephony: v.partial(
                v.object({
                  telephony_regions: v.boolean(),
                  third_party_audio: v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow users to join the meeting using the existing 3rd party audio configuration.',
                    ),
                  ),
                }),
              ),
              tsp: v.partial(
                v.object({
                  call_out: v.pipe(v.boolean(), v.description('')),
                  show_international_numbers_link: v.pipe(v.boolean(), v.description('')),
                }),
              ),
            }),
          ),
          v.partial(
            v.object({
              meeting_security: v.partial(
                v.object({
                  auto_security: v.pipe(
                    v.boolean(),
                    v.description(
                      '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                    ),
                  ),
                  embed_password_in_join_link: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                    ),
                  ),
                  encryption_type: v.pipe(
                    v.picklist(['enhanced_encryption', 'e2ee']),
                    v.description(
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                    ),
                  ),
                  end_to_end_encrypted_meetings: v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                    ),
                  ),
                  meeting_password: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                    ),
                  ),
                  meeting_password_requirement: v.pipe(
                    v.partial(
                      v.object({
                        consecutive_characters_length: v.union([
                          v.literal(0),
                          v.literal(4),
                          v.literal(5),
                          v.literal(6),
                          v.literal(7),
                          v.literal(8),
                        ]),
                        have_letter: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                          ),
                        ),
                        have_number: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                          ),
                        ),
                        have_special_character: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                          ),
                        ),
                        have_upper_and_lower_characters: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                          ),
                        ),
                        length: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The minimum length that the meeting/webinar passcode needs to have.',
                          ),
                        ),
                        only_allow_numeric: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the passcode must only contain numbers and no other characters.',
                          ),
                        ),
                        weak_enhance_detection: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, users will be informed if the provided passcode is weak.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                    ),
                  ),
                  phone_password: v.pipe(
                    v.boolean(),
                    v.description(
                      'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                    ),
                  ),
                  pmi_password: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                    ),
                  ),
                  require_password_for_scheduled_meeting: v.pipe(
                    v.boolean(),
                    v.description(
                      'Require a passcode for meetings which have already been scheduled.\n',
                    ),
                  ),
                  require_password_for_scheduled_webinar: v.pipe(
                    v.boolean(),
                    v.description(
                      'Require a passcode for webinars which have already been scheduled.\n',
                    ),
                  ),
                  waiting_room: v.pipe(
                    v.boolean(),
                    v.description(
                      'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                    ),
                  ),
                  waiting_room_settings: v.pipe(
                    v.partial(
                      v.object({
                        participants_to_place_in_waiting_room: v.pipe(
                          v.union([v.literal(0), v.literal(1), v.literal(2)]),
                          v.description(
                            '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                          ),
                        ),
                        users_who_can_admit_participants_from_waiting_room: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                          ),
                        ),
                        whitelisted_domains_for_waiting_room: v.pipe(
                          v.string(),
                          v.description(
                            'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                          ),
                        ),
                      }),
                    ),
                    v.description('Specify the settings to be applied if waiting room is enabled.'),
                  ),
                  webinar_password: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                    ),
                  ),
                }),
              ),
            }),
          ),
        ]),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdManagedDomains: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            domains: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    domain: v.pipe(v.string(), v.description('Domain name.')),
                    status: v.pipe(v.string(), v.description('Domain status.')),
                  }),
                ),
              ),
              v.description('List of managed domain objects.'),
            ),
            total_records: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total records.')),
          }),
        ),
        v.description('List of managed domains.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdOptions: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        billing_auto_renew: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggle whether automatic billing renewal is on or off.'),
          ),
        ),
        meeting_connector_list: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
            ),
          ),
        ),
        pay_mode: v.pipe(
          v.optional(v.picklist(['master', 'sub']), 'master'),
          v.description(
            'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
          ),
        ),
        room_connector_list: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
            ),
          ),
        ),
        share_mc: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
          ),
        ),
        share_rc: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdOwner: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email address of the new owner.'),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdPhoneSettings: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        byoc: v.optional(
          v.partial(
            v.object({
              enable: v.pipe(
                v.boolean(),
                v.description(
                  'Set the value of this field to `true` to allow a sub account to add BYOC numbers from the Zoom web admin portal.',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdPhoneSetup: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        emergency_address: v.pipe(
          v.object({
            address_line1: v.pipe(v.string(), v.description('Specify the street address.')),
            address_line2: v.optional(
              v.pipe(
                v.string(),
                v.description('Specify any building number, floor number, or unit number.'),
              ),
            ),
            city: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'City of the emergency address. Required or optional dependent on different countries.',
                ),
              ),
            ),
            country: v.pipe(
              v.string(),
              v.description(
                'Specify the two letter [country code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) (Alpha-2 code in ISO-3166).',
              ),
            ),
            state_code: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'State code of the emergency address. Required or optional dependent on the country and state.',
                ),
              ),
            ),
            zip: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Zip code of the emergency address. Required or optional dependent on different countries.',
                ),
              ),
            ),
          }),
          v.description('Specify emergency address for the account.'),
        ),
        extension_number: v.pipe(
          v.optional(v.string(), '800'),
          v.description(
            'Specify extension number that will be associated with the owner of the account.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdPhoneSipTrunkTrunks: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        sip_trunks: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  carrier_account: v.optional(
                    v.pipe(v.string(), v.description('The account associated to the carrier.')),
                  ),
                  id: v.optional(
                    v.pipe(
                      v.string(),
                      v.description("Unique identifier of the master account's SIP trunk."),
                    ),
                  ),
                  name: v.pipe(
                    v.optional(v.string(), 'master SIP Trunk name'),
                    v.description(
                      'The name of the SIP Trunk. If this is not used, the master SIP Trunk name will be the default.\n',
                    ),
                  ),
                }),
              ),
              v.maxLength(3),
            ),
            v.description('SIP trunk configurations.'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          sip_trunks: v.array(
            v.partial(
              v.object({
                carrier_account: v.pipe(v.string(), v.description('Carrier account.')),
                id: v.pipe(
                  v.string(),
                  v.description('Unique identifier of the SIP trunk of the sub account.'),
                ),
                name: v.pipe(v.string(), v.description('Name of the SIP trunk.')),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdPhoneSipTrunkTrunksSipTrunkId: t.procedure
    .input(
      v.object({
        sipTrunkId: v.string(),
        accountId: v.string(),
        carrier_account: v.optional(
          v.pipe(v.string(), v.description('Account associated with the carrier.')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of the SIP Trunk.'))),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdPlans: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(
      v.partial(
        v.object({
          plan_audio: v.pipe(
            v.partial(
              v.object({
                callout_countries: v.pipe(
                  v.string(),
                  v.description(
                    'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                  ),
                ),
                ddi_numbers: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Dedicated dial-In numbers.'),
                ),
                next_invoice_date: v.pipe(
                  v.string(),
                  v.description('Next invoice date for the plan.'),
                ),
                premium_countries: v.pipe(
                  v.string(),
                  v.description(
                    'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
                  ),
                ),
                service_effective_date: v.pipe(
                  v.string(),
                  v.description('Date at which the plan became effective on the account.'),
                ),
                status: v.pipe(
                  v.picklist(['active', 'cancel', 'expired']),
                  v.description('Status of the plan.'),
                ),
                tollfree_countries: v.pipe(
                  v.string(),
                  v.description(
                    'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
                  ),
                ),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'Additional audio conferencing <a href="/api-reference/other-references/plans">plan type.</a>',
                  ),
                ),
              }),
            ),
            v.description(
              'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type.</a>',
            ),
          ),
          plan_base: v.partial(
            v.object({
              hosts: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
                ),
              ),
              next_invoice_date: v.pipe(
                v.string(),
                v.description('Next invoice date for the plan.'),
              ),
              service_effective_date: v.pipe(
                v.string(),
                v.description('Date at which the plan became effective on the account.'),
              ),
              status: v.pipe(
                v.picklist(['active', 'cancel', 'expired']),
                v.description('Status of the plan.'),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                ),
              ),
            }),
          ),
          plan_large_meeting: v.array(
            v.pipe(
              v.partial(
                v.object({
                  hosts: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Account plan number of hosts.'),
                  ),
                  next_invoice_date: v.pipe(
                    v.string(),
                    v.description('Next invoice date for the plan.'),
                  ),
                  service_effective_date: v.pipe(
                    v.string(),
                    v.description('Date at which the plan became effective on the account.'),
                  ),
                  status: v.pipe(
                    v.picklist(['active', 'cancel', 'expired']),
                    v.description('Status of the plan.'),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description(
                      'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                    ),
                  ),
                }),
              ),
              v.description('Account plan object.'),
            ),
          ),
          plan_phone: v.pipe(
            v.partial(
              v.object({
                plan_base: v.pipe(
                  v.partial(
                    v.object({
                      callout_countries: v.pipe(
                        v.string(),
                        v.description(
                          'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                        ),
                      ),
                      next_invoice_date: v.pipe(
                        v.string(),
                        v.description('Next invoice date for the plan.'),
                      ),
                      service_effective_date: v.pipe(
                        v.string(),
                        v.description('Date at which the plan became effective on the account.'),
                      ),
                      status: v.pipe(
                        v.picklist(['active', 'cancel', 'expired']),
                        v.description('Status of the plan.'),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                        ),
                      ),
                    }),
                  ),
                  v.description('Additional phone base plans.'),
                ),
                plan_calling: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        hosts: v.pipe(v.number(), v.integer()),
                        next_invoice_date: v.pipe(
                          v.string(),
                          v.description('Next invoice date for the plan.'),
                        ),
                        service_effective_date: v.pipe(
                          v.string(),
                          v.description('Date at which the plan became effective on the account.'),
                        ),
                        status: v.pipe(
                          v.picklist(['active', 'cancel', 'expired']),
                          v.description('Status of the plan.'),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description(
                            'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                          ),
                        ),
                      }),
                    ),
                  ),
                  v.description('Additional phone calling plans.'),
                ),
                plan_number: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        hosts: v.pipe(v.number(), v.integer()),
                        next_invoice_date: v.pipe(
                          v.string(),
                          v.description('Next invoice date for the plan.'),
                        ),
                        service_effective_date: v.pipe(
                          v.string(),
                          v.description('Date at which the plan became effective on the account.'),
                        ),
                        status: v.pipe(
                          v.picklist(['active', 'cancel', 'expired']),
                          v.description('Status of the plan.'),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description(
                            'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                          ),
                        ),
                      }),
                    ),
                  ),
                  v.description('Additional phone number plans.'),
                ),
              }),
            ),
            v.description('Phone Plan Object'),
          ),
          plan_recording: v.pipe(v.string(), v.description('Additional Cloud Recording plan.')),
          plan_recording_next_invoice_date: v.pipe(
            v.string(),
            v.description('Next invoice date of Additional Cloud Recording plan.'),
          ),
          plan_recording_service_effective_date: v.pipe(
            v.string(),
            v.description('Plan start date of Additional Cloud Recording plan.'),
          ),
          plan_recording_status: v.pipe(
            v.picklist(['Active', 'Cancelled']),
            v.description('Status of additional Cloud Recording plan.'),
          ),
          plan_room_connector: v.partial(
            v.object({
              hosts: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Account plan number of hosts.'),
              ),
              next_invoice_date: v.pipe(
                v.string(),
                v.description('Next invoice date for the plan.'),
              ),
              service_effective_date: v.pipe(
                v.string(),
                v.description('Date at which the plan became effective on the account.'),
              ),
              status: v.pipe(
                v.picklist(['active', 'cancel', 'expired']),
                v.description('Status of the plan.'),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                ),
              ),
            }),
          ),
          plan_webinar: v.array(
            v.pipe(
              v.partial(
                v.object({
                  hosts: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Account plan number of hosts.'),
                  ),
                  next_invoice_date: v.pipe(
                    v.string(),
                    v.description('Next invoice date for the plan.'),
                  ),
                  service_effective_date: v.pipe(
                    v.string(),
                    v.description('Date at which the plan became effective on the account.'),
                  ),
                  status: v.pipe(
                    v.picklist(['active', 'cancel', 'expired']),
                    v.description('Status of the plan.'),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description(
                      'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                    ),
                  ),
                }),
              ),
              v.description('Account plan object.'),
            ),
          ),
          plan_zoom_rooms: v.partial(
            v.object({
              hosts: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Account plan number of hosts.'),
              ),
              next_invoice_date: v.pipe(
                v.string(),
                v.description('Next invoice date for the plan.'),
              ),
              service_effective_date: v.pipe(
                v.string(),
                v.description('Date at which the plan became effective on the account.'),
              ),
              status: v.pipe(
                v.picklist(['active', 'cancel', 'expired']),
                v.description('Status of the plan.'),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdPlans: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        body: v.intersect([
          v.partial(
            v.object({
              contact: v.pipe(
                v.object({
                  address: v.pipe(v.string(), v.description("Billing Contact's address.")),
                  apt: v.optional(
                    v.pipe(v.string(), v.description("Billing Contact's apartment/suite.")),
                  ),
                  city: v.pipe(v.string(), v.description("Billing Contact's city.")),
                  country: v.pipe(
                    v.string(),
                    v.description(
                      "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
                    ),
                  ),
                  email: v.pipe(v.string(), v.description("Billing Contact's email address.")),
                  first_name: v.pipe(v.string(), v.description("Billing Contact's first name.")),
                  last_name: v.pipe(v.string(), v.description("Billing Contact's last name.")),
                  phone_number: v.pipe(
                    v.string(),
                    v.description("Billing Contact's phone number."),
                  ),
                  state: v.pipe(v.string(), v.description("Billing Contact's state.")),
                  zip: v.pipe(v.string(), v.description("Billing Contact's zip/postal code.")),
                }),
                v.description('Billing Contact object.'),
              ),
            }),
          ),
          v.pipe(
            v.object({
              plan_audio: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      callout_countries: v.pipe(
                        v.string(),
                        v.description(
                          'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                        ),
                      ),
                      ddi_numbers: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Dedicated dial-In numbers.'),
                      ),
                      premium_countries: v.pipe(
                        v.string(),
                        v.description(
                          'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
                        ),
                      ),
                      tollfree_countries: v.pipe(
                        v.string(),
                        v.description(
                          'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
                        ),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
                  ),
                ),
              ),
              plan_base: v.pipe(
                v.object({
                  hosts: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
                    ),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description(
                      'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                    ),
                  ),
                }),
                v.description('Account base plan object.'),
              ),
              plan_large_meeting: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          hosts: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Account plan number of hosts.'),
                          ),
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                            ),
                          ),
                        }),
                      ),
                      v.description('Account plan object.'),
                    ),
                  ),
                  v.description('Additional large meeting Plans.'),
                ),
              ),
              plan_phone: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      plan_base: v.pipe(
                        v.partial(
                          v.object({
                            callout_countries: v.pipe(
                              v.string(),
                              v.description(
                                'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                              ),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description(
                                'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                              ),
                            ),
                          }),
                        ),
                        v.description('Additional phone base plans.'),
                      ),
                      plan_calling: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              hosts: v.pipe(v.number(), v.integer()),
                              type: v.pipe(
                                v.string(),
                                v.description(
                                  'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description('Additional phone calling plans.'),
                      ),
                      plan_number: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              hosts: v.pipe(v.number(), v.integer()),
                              type: v.pipe(
                                v.string(),
                                v.description(
                                  'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description('Additional phone number plans.'),
                      ),
                    }),
                  ),
                  v.description('Phone Plan Object'),
                ),
              ),
              plan_recording: v.optional(
                v.pipe(v.string(), v.description('Additional cloud recording plan.')),
              ),
              plan_room_connector: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      hosts: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Account plan number of hosts.'),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                        ),
                      ),
                    }),
                  ),
                  v.description('Account plan object.'),
                ),
              ),
              plan_webinar: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          hosts: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Account plan number of hosts.'),
                          ),
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                            ),
                          ),
                        }),
                      ),
                      v.description('Account plan object.'),
                    ),
                  ),
                  v.description('Additional webinar plans.'),
                ),
              ),
              plan_zoom_rooms: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      hosts: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Account plan number of hosts.'),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                        ),
                      ),
                    }),
                  ),
                  v.description('Account plan object.'),
                ),
              ),
            }),
            v.description('Account Plans object.'),
          ),
        ]),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdPlansAddons: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        hosts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of hosts for this plan.'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdPlansAddons: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        body: v.union([
          v.pipe(
            v.object({
              hosts: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of hosts for this plan.'),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                ),
              ),
            }),
            v.description('Account plan object.'),
          ),
          v.pipe(
            v.object({
              plan_details: v.pipe(
                v.partial(
                  v.object({
                    plan_base: v.pipe(
                      v.partial(
                        v.object({
                          callout_countries: v.pipe(
                            v.string(),
                            v.description(
                              'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                            ),
                          ),
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                            ),
                          ),
                        }),
                      ),
                      v.description('Additional phone base plans.'),
                    ),
                    plan_calling: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            hosts: v.pipe(v.number(), v.integer()),
                            type: v.pipe(
                              v.string(),
                              v.description(
                                'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('Additional phone calling plans.'),
                    ),
                    plan_number: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            hosts: v.pipe(v.number(), v.integer()),
                            type: v.pipe(
                              v.string(),
                              v.description(
                                'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('Additional phone number plans.'),
                    ),
                  }),
                ),
                v.description('Phone Plan Object'),
              ),
              type: v.pipe(v.string(), v.description('Zoom Phone Plan `plan_phone`')),
            }),
            v.description('Zoom Phone Plan Object'),
          ),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdPlansAddonsStatus: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        action: v.optional(
          v.pipe(
            v.literal('cancel'),
            v.description(
              'The action that needs to be taken for this sub account. Value must be set to "cancel".',
            ),
          ),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('Additional comments about the cancellation decision.')),
        ),
        reason: v.optional(
          v.pipe(
            v.union([
              v.literal(1),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
              v.literal(6),
            ]),
            v.description(
              'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans).',
            ),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdPlansBase: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        hosts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdPlansBaseStatus: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        action: v.pipe(
          v.string(),
          v.description(
            'The action that needs to be taken for this sub account. Value must be set to "cancel".',
          ),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('Additional comments about the cancellation decision.')),
        ),
        reason: v.optional(
          v.pipe(
            v.union([
              v.literal(1),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
              v.literal(6),
            ]),
            v.description(
              'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdPlansUsage: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(
      v.partial(
        v.object({
          plan_base: v.pipe(
            v.array(
              v.partial(
                v.object({
                  hosts: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of hosts under the base plan.'),
                  ),
                  type: v.pipe(v.string(), v.description('Type of the base plan. ')),
                  usage: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of usage of this plan.'),
                  ),
                }),
              ),
            ),
            v.description('The base plan subscribed for the sub account.'),
          ),
          plan_large_meeting: v.pipe(
            v.array(
              v.partial(
                v.object({
                  hosts: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of hosts in this plan. '),
                  ),
                  type: v.pipe(v.string(), v.description('Large meeting Plan Type')),
                  usage: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of usages for this account plan.'),
                  ),
                }),
              ),
            ),
            v.description('Large Meeting Plan'),
          ),
          plan_recording: v.pipe(
            v.partial(
              v.object({
                free_storage: v.pipe(v.string(), v.description('Recording free storage.')),
                free_storage_usage: v.pipe(
                  v.string(),
                  v.description('Amount of free storage used.'),
                ),
                plan_storage: v.pipe(v.string(), v.description('Recording plan storage.')),
                plan_storage_exceed: v.string(),
                plan_storage_usage: v.pipe(v.string(), v.description('Recording storage usage.')),
                type: v.pipe(v.string(), v.description('Recording plan type.')),
              }),
            ),
            v.description('Recording Plan'),
          ),
          plan_united: v.pipe(
            v.partial(
              v.object({
                hosts: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of licenses purchased.'),
                ),
                name: v.pipe(v.string(), v.description('Name of the plan.')),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'Plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-united-plans).',
                  ),
                ),
                usage: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of licenses that are already being used.'),
                ),
              }),
            ),
            v.description('[Zoom United](https://zoom.us/pricing/zoom-bundles) plan.'),
          ),
          plan_webinar: v.pipe(
            v.array(
              v.partial(
                v.object({
                  hosts: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of hosts in this plan.'),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description('The type of Webinar plan for the account.'),
                  ),
                  usage: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The total number of plan usage.'),
                  ),
                }),
              ),
            ),
            v.description('Webinar Plan'),
          ),
          plan_zoom_rooms: v.pipe(
            v.array(
              v.partial(
                v.object({
                  hosts: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of hosts in this plan.'),
                  ),
                  type: v.pipe(v.string(), v.description('THe plan type for Zoom room plan.')),
                  usage: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The total number of usage for this plan.'),
                  ),
                }),
              ),
            ),
            v.description('Zoom Rooms Plan'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdRecordings: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        next_page_token: v.optional(v.string()),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "The start date for the monthly range for which you would like to retrieve recordings. The maximum range can be a month. If no value is provided for this field, the default will be current date. For example, if you make the API request on June 30, 2020, without providing the “from” and “to” parameters, by default the value of 'from' field will be “2020-06-30” and the value of the 'to' field will be “2020-07-01”.",
            ),
          ),
          meetings: v.pipe(
            v.array(
              v.partial(
                v.object({
                  duration: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The scheduled duration of the meeting.'),
                  ),
                  host_id: v.pipe(
                    v.string(),
                    v.description('User ID of the user who is set as the host of the meeting.'),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'Meeting ID - Unique Identifier of a meeting, also known as Meeting Number.',
                    ),
                  ),
                  recording_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The total number of recordings retrieved from the account.'),
                  ),
                  recording_files: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          download_url: v.pipe(
                            v.string(),
                            v.description('The URL using which the recording can be downloaded'),
                          ),
                          file_size: v.pipe(
                            v.number(),
                            v.description('The size of the recording file in bytes.'),
                          ),
                          file_type: v.pipe(
                            v.picklist(['MP4', 'M4A', 'CHAT', 'TRANSCRIPT', 'CC', 'CSV', 'TB']),
                            v.description(
                              'The recording file type. The value of this field could be one of the following:<br>\n* `MP4`: Video file of the recording.<br>\n* `M4A` Audio-only file of the recording.<br>\n* `TB`: Timestamp file of the recording in JSON format.<br> \n* `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> \n* `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>\n* `CC`: File containing closed captions of the recording in VTT file format.<br>\n* `CSV`: File containing polling data in csv format.\n\nA recording file object with file type of either `CC` or `TB` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                            ),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.description('Recording ID. Identifier for the recording.'),
                          ),
                          meeting_id: v.pipe(
                            v.string(),
                            v.description(
                              'Universally unique identifier of the meeting instance that was being recorded.',
                            ),
                          ),
                          play_url: v.pipe(
                            v.string(),
                            v.description('The URL using which recording can be played.'),
                          ),
                          recording_end: v.pipe(
                            v.string(),
                            v.description('The date and time at which the recording ended.'),
                          ),
                          recording_start: v.pipe(
                            v.string(),
                            v.description('The date and time at which the recording started.'),
                          ),
                          recording_type: v.pipe(
                            v.picklist([
                              'shared_screen_with_speaker_view(CC)',
                              'shared_screen_with_speaker_view',
                              'shared_screen_with_gallery_view',
                              'active_speaker',
                              'gallery_view',
                              'shared_screen',
                              'audio_only',
                              'audio_transcript',
                              'chat_file',
                              'poll',
                              'host_video',
                              'closed_caption',
                              'timeline',
                              'thumbnail',
                            ]),
                            v.description(
                              'The recording type. The value of this field can be one of the following:<br>\n* `shared_screen_with_speaker_view(CC)`\n* `shared_screen_with_speaker_view`\n* `shared_screen_with_gallery_view`\n* `shared_screen`\n* `active_speaker`\n* `gallery_view`\n* `audio_only`\n* `audio_transcript`\n* `chat_file`\n* `host_video`\n* `closed_caption`\n* `poll`\n* `timeline`\n* `thumbnail`\n',
                            ),
                          ),
                          status: v.pipe(
                            v.picklist(['completed', 'processing']),
                            v.description(
                              'The status of the recording, either `completed` or `processing`. ',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description('Recording files object'),
                  ),
                  start_time: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date and time at which the meeting started.'),
                  ),
                  topic: v.pipe(v.string(), v.description('Meeting topic.')),
                  total_size: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The total size of the meeting in bytes.'),
                  ),
                  uuid: v.pipe(
                    v.string(),
                    v.description(
                      'Universally Unique Identifier of a meeting instance. Each meeting instance will have its own meeting UUID.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('Meetings Object'),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            ),
          ),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of records returned within a single API call.'),
          ),
          to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The end date for the monthly range for which you would like to retrieve recordings. The maximum range can be a month.',
            ),
          ),
          total_records: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of records found for this request across all pages.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdSettings: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        option: v.optional(v.picklist(['meeting_authentication', 'recording_authentication'])),
        custom_query_fields: v.optional(v.string()),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            email_notification: v.pipe(
              v.partial(
                v.object({
                  alternative_host_reminder: v.pipe(
                    v.boolean(),
                    v.description(
                      'Notify when an alternative host is set or removed from a meeting.',
                    ),
                  ),
                  cancel_meeting_reminder: v.pipe(
                    v.boolean(),
                    v.description('Notify the host and participants when a meeting is cancelled.'),
                  ),
                  cloud_recording_avaliable_reminder: v.pipe(
                    v.boolean(),
                    v.description('Notify host when cloud recording is available.'),
                  ),
                  jbh_reminder: v.pipe(
                    v.boolean(),
                    v.description(
                      'Notify the host when participants join the meeting before them.',
                    ),
                  ),
                  low_host_count_reminder: v.pipe(
                    v.boolean(),
                    v.description('Notify user when host licenses are running low.'),
                  ),
                  schedule_for_reminder: v.pipe(
                    v.boolean(),
                    v.description(
                      'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                    ),
                  ),
                }),
              ),
              v.description('Account Settings: Notification.'),
            ),
            feature: v.pipe(
              v.partial(
                v.object({
                  meeting_capacity: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Set the maximum number of participants a host can have in a single meeting.',
                    ),
                  ),
                }),
              ),
              v.description('Account Settings: Feature.'),
            ),
            in_meeting: v.pipe(
              v.object({
                alert_guest_join: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Identify guest participants in a meeting or webinar.'),
                  ),
                ),
                allow_live_streaming: v.optional(
                  v.pipe(v.boolean(), v.description('Allow live streaming.')),
                ),
                allow_participants_to_rename: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
                    ),
                  ),
                ),
                allow_show_zoom_windows: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Show the Zoom desktop application when sharing screens. '),
                  ),
                ),
                annotation: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow participants to use annotation tools to add information to shared screens.',
                    ),
                  ),
                ),
                anonymous_question_answer: v.optional(
                  v.pipe(v.boolean(), v.description('Allow an anonymous Q&A in a webinar.')),
                ),
                attendee_on_hold: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                  ),
                ),
                auto_answer: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
                    ),
                  ),
                ),
                auto_saving_chat: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
                    ),
                  ),
                ),
                breakout_room: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow host to split meeting participants into separate, smaller rooms.',
                    ),
                  ),
                ),
                chat: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow meeting participants to send a message that is visible to all participants.',
                    ),
                  ),
                ),
                closed_caption: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
                    ),
                  ),
                ),
                co_host: v.optional(
                  v.pipe(v.boolean(), v.description('Allow the host to add co-hosts.')),
                ),
                custom_data_center_regions: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                    ),
                  ),
                ),
                custom_live_streaming_service: v.optional(
                  v.pipe(v.boolean(), v.description('Custom live streaming.')),
                ),
                custom_service_instructions: v.optional(
                  v.pipe(v.string(), v.description('Custom service instructions.')),
                ),
                data_center_regions: v.optional(
                  v.pipe(
                    v.union([
                      v.literal('EU'),
                      v.literal('HK'),
                      v.literal('AU'),
                      v.literal('IN'),
                      v.literal('TY'),
                      v.literal('CN'),
                      v.literal('US'),
                      v.literal('CA'),
                    ]),
                    v.description(
                      'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                    ),
                  ),
                ),
                dscp_audio: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(63)),
                    v.description('DSCP audio.'),
                  ),
                ),
                dscp_marking: v.optional(v.pipe(v.boolean(), v.description('DSCP marking.'))),
                dscp_video: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(63)),
                    v.description('DSCP video.'),
                  ),
                ),
                e2e_encryption: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                    ),
                  ),
                ),
                entry_exit_chime: v.optional(
                  v.pipe(
                    v.picklist(['host', 'all', 'none']),
                    v.description(
                      'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
                    ),
                  ),
                ),
                far_end_camera_control: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow another user to take control of your camera during a meeting.',
                    ),
                  ),
                ),
                feedback: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
                    ),
                  ),
                ),
                file_transfer: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
                    ),
                  ),
                ),
                group_hd: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
                    ),
                  ),
                ),
                meeting_reactions: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
                    ),
                  ),
                ),
                original_audio: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Allow users to select original sound in their client settings.'),
                  ),
                ),
                p2p_connetion: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Peer to peer connection while only two people are in a meeting.',
                    ),
                  ),
                ),
                p2p_ports: v.optional(
                  v.pipe(v.boolean(), v.description('Peer to peer listening ports range.')),
                ),
                polling: v.optional(
                  v.pipe(v.boolean(), v.description('Add "Polls" to the meeting controls.')),
                ),
                ports_range: v.pipe(
                  v.optional(v.string(), ''),
                  v.description(
                    'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
                  ),
                ),
                post_meeting_feedback: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Display a thumbs up or down survey at the end of each meeting.'),
                  ),
                ),
                private_chat: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow a meeting participant to send a private message to another participant.',
                    ),
                  ),
                ),
                record_play_own_voice: v.optional(
                  v.pipe(v.boolean(), v.description('Record and play their own voice.')),
                ),
                remote_control: v.optional(
                  v.pipe(v.boolean(), v.description('Allow users to request remote control.')),
                ),
                request_permission_to_unmute: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
                    ),
                  ),
                ),
                screen_sharing: v.optional(
                  v.pipe(v.boolean(), v.description('Allow screen sharing.')),
                ),
                sending_default_email_invites: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Only show the default email when sending email invites.'),
                  ),
                ),
                show_a_join_from_your_browser_link: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
                    ),
                  ),
                ),
                show_meeting_control_toolbar: v.optional(
                  v.pipe(v.boolean(), v.description('Always show the meeting control toolbar.')),
                ),
                stereo_audio: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Allow users to select stereo audio in their client settings.'),
                  ),
                ),
                use_html_format_email: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Use HTML formatted email for the Outlook plugin.'),
                  ),
                ),
                virtual_background: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
                    ),
                  ),
                ),
                virtual_background_settings: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        allow_upload_custom: v.pipe(
                          v.boolean(),
                          v.description('Allow users to upload custom backgrounds.'),
                        ),
                        allow_videos: v.pipe(
                          v.boolean(),
                          v.description('Allow use of videos for virtual backgrounds.'),
                        ),
                        enable: v.pipe(v.boolean(), v.description('Enable virtual background.')),
                        files: v.array(
                          v.partial(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('Unique identifier of the file.'),
                              ),
                              is_default: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Indicates whether or not this file is the default virtual background file.',
                                ),
                              ),
                              name: v.pipe(v.string(), v.description('File name.')),
                              size: v.pipe(v.string(), v.description('File size.')),
                              type: v.pipe(v.string(), v.description('File type.')),
                            }),
                          ),
                        ),
                      }),
                    ),
                    v.description('Settings to manage virtual background.'),
                  ),
                ),
                watermark: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Add a watermark when viewing a shared screen.'),
                  ),
                ),
                webinar_question_answer: v.optional(
                  v.pipe(v.boolean(), v.description('Allow a Q&A in a webinar.')),
                ),
                whiteboard: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow participants to share a whiteboard that includes annotation tools.',
                    ),
                  ),
                ),
                who_can_share_screen: v.optional(
                  v.pipe(
                    v.picklist(['host', 'all']),
                    v.description(
                      'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                    ),
                  ),
                ),
                who_can_share_screen_when_someone_is_sharing: v.optional(
                  v.pipe(
                    v.picklist(['host', 'all']),
                    v.description(
                      'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                    ),
                  ),
                ),
                workplace_by_facebook: v.optional(
                  v.pipe(v.boolean(), v.description('Workplace by facebook.')),
                ),
              }),
              v.description('Account Settings: In Meeting.'),
            ),
            integration: v.pipe(
              v.partial(
                v.object({
                  box: v.pipe(
                    v.boolean(),
                    v.description(
                      'Enable users who join a meeting from their mobile device to share content from their Box account.',
                    ),
                  ),
                  dropbox: v.pipe(
                    v.boolean(),
                    v.description(
                      'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
                    ),
                  ),
                  google_calendar: v.pipe(
                    v.boolean(),
                    v.description('Enable meetings to be scheduled using Google Calendar.'),
                  ),
                  google_drive: v.pipe(
                    v.boolean(),
                    v.description(
                      'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
                    ),
                  ),
                  kubi: v.pipe(
                    v.boolean(),
                    v.description(
                      'Enable users to control a connected Kubi device from within a Zoom meeting.',
                    ),
                  ),
                  microsoft_one_drive: v.pipe(
                    v.boolean(),
                    v.description(
                      'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
                    ),
                  ),
                }),
              ),
              v.description('Account Settings: Integration.'),
            ),
            profile: v.partial(
              v.object({
                recording_storage_location: v.partial(
                  v.object({
                    allowed_values: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                      ),
                    ),
                    value: v.pipe(v.string(), v.description('Abbreviated country code.')),
                  }),
                ),
              }),
            ),
            recording: v.pipe(
              v.partial(
                v.object({
                  account_user_access_recording: v.pipe(
                    v.boolean(),
                    v.description(
                      'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
                    ),
                  ),
                  allow_recovery_deleted_cloud_recordings: v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
                    ),
                  ),
                  archive: v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(v.boolean(), v.description('Enable the archiving feature.')),
                        settings: v.partial(
                          v.object({
                            audio_file: v.pipe(
                              v.boolean(),
                              v.description(
                                'Include in-meeting and/or in-webinar audio in the archive.',
                              ),
                            ),
                            cc_transcript_file: v.pipe(
                              v.boolean(),
                              v.description('Include closed caption or transcript in the archive.'),
                            ),
                            chat_file: v.pipe(
                              v.boolean(),
                              v.description('Include in-meeting chat in the archive.'),
                            ),
                            chat_with_sender_email: v.pipe(
                              v.boolean(),
                              v.description('Include user email in in-meeting chat file.'),
                            ),
                            video_file: v.pipe(
                              v.boolean(),
                              v.description(
                                'Include in-meeting and/or in-webinar video in the archive.',
                              ),
                            ),
                          }),
                        ),
                        type: v.pipe(
                          v.union([v.literal(1), v.literal(2), v.literal(3)]),
                          v.description(
                            'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
                    ),
                  ),
                  auto_delete_cmr: v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
                    ),
                  ),
                  auto_delete_cmr_days: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
                    ),
                  ),
                  auto_recording: v.pipe(
                    v.picklist(['local', 'cloud', 'none']),
                    v.description(
                      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                    ),
                  ),
                  cloud_recording: v.pipe(
                    v.boolean(),
                    v.description('Allow hosts to record and save the meeting in the cloud.'),
                  ),
                  cloud_recording_download: v.pipe(
                    v.boolean(),
                    v.description('Cloud recording downloads.'),
                  ),
                  cloud_recording_download_host: v.pipe(
                    v.boolean(),
                    v.description('Only the host can download cloud recordings.'),
                  ),
                  host_delete_cloud_recording: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
                    ),
                  ),
                  ip_address_access_control: v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                          ),
                        ),
                        ip_addresses_or_ranges: v.pipe(
                          v.string(),
                          v.description(
                            'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Setting to allow cloud recording access only from specific IP address ranges.\n',
                    ),
                  ),
                  local_recording: v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow hosts and participants to record the meeting using a local file.',
                    ),
                  ),
                  prevent_host_access_recording: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
                    ),
                  ),
                  record_audio_file: v.pipe(
                    v.boolean(),
                    v.description('Record an audio only file.'),
                  ),
                  record_gallery_view: v.pipe(
                    v.boolean(),
                    v.description('Record the gallery view with a shared screen.'),
                  ),
                  record_speaker_view: v.pipe(
                    v.boolean(),
                    v.description('Record the active speaker with a shared screen.'),
                  ),
                  recording_audio_transcript: v.pipe(
                    v.boolean(),
                    v.description(
                      'Automatically transcribe the audio of the meeting or webinar to the cloud.',
                    ),
                  ),
                  recording_disclaimer: v.pipe(
                    v.boolean(),
                    v.description('Show a disclaimer to participants before a recording starts\n'),
                  ),
                  recording_password_requirement: v.pipe(
                    v.partial(
                      v.object({
                        have_letter: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                          ),
                        ),
                        have_number: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                          ),
                        ),
                        have_special_character: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether or not password must contain at least one special character(!, @, #..).',
                          ),
                        ),
                        length: v.pipe(
                          v.pipe(v.number(), v.integer(), v.maxValue(10)),
                          v.description('Minimum required length for the password.'),
                        ),
                        only_allow_numeric: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether or not password must contain only numeric characters.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
                    ),
                  ),
                  required_password_for_existing_cloud_recordings: v.pipe(
                    v.boolean(),
                    v.description('Require a passcode to access existing cloud recordings.'),
                  ),
                  save_chat_text: v.pipe(
                    v.boolean(),
                    v.description('Save the chat text from the meeting.'),
                  ),
                  show_timestamp: v.pipe(
                    v.boolean(),
                    v.description('Add a timestamp to the recording.'),
                  ),
                }),
              ),
              v.description('Account Settings: Recording.'),
            ),
            schedule_meeting: v.pipe(
              v.object({
                audio_type: v.pipe(
                  v.optional(v.picklist(['both', 'telephony', 'voip', 'thirdParty']), 'both'),
                  v.description(
                    'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
                  ),
                ),
                enforce_login: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Only Zoom users who are signed in can join meetings.'),
                  ),
                ),
                enforce_login_domains: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Only signed in users with a specified domain can join the meeting. ',
                    ),
                  ),
                ),
                enforce_login_with_domains: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Only signed in users with a specific domain can join meetings.'),
                  ),
                ),
                force_pmi_jbh_password: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Require a password for Personal Meetings if attendees can join before host.',
                    ),
                  ),
                ),
                host_video: v.optional(
                  v.pipe(v.boolean(), v.description('Start meetings with the host video on.')),
                ),
                join_before_host: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow participants to join the meeting before the host arrives.',
                    ),
                  ),
                ),
                meeting_password_requirement: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        consecutive_characters_length: v.union([
                          v.literal(0),
                          v.literal(4),
                          v.literal(5),
                          v.literal(6),
                          v.literal(7),
                          v.literal(8),
                        ]),
                        have_letter: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                          ),
                        ),
                        have_number: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                          ),
                        ),
                        have_special_character: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                          ),
                        ),
                        have_upper_and_lower_characters: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the password must include both uppercase and lowercase characters.',
                          ),
                        ),
                        length: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The minimum length that the meeting/webinar password needs to have.',
                          ),
                        ),
                        only_allow_numeric: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the password must only contain numbers and no other characters.',
                          ),
                        ),
                        weak_enhance_detection: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, users will be informed if the provided password is weak.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                    ),
                  ),
                ),
                not_store_meeting_topic: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Always display "Zoom Meeting" as the meeting topic.'),
                  ),
                ),
                participant_video: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Start meetings with the participant video on. Participants can change this setting during the meeting.',
                    ),
                  ),
                ),
                personal_meeting: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                    ),
                  ),
                ),
                require_password_for_instant_meetings: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                    ),
                  ),
                ),
                require_password_for_pmi_meetings: v.optional(
                  v.pipe(
                    v.picklist(['jbh_only', 'all', 'none']),
                    v.description(
                      'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                    ),
                  ),
                ),
                require_password_for_scheduled_meetings: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Require a password for meetings which have already been scheduled\n',
                    ),
                  ),
                ),
                require_password_for_scheduling_new_meetings: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                    ),
                  ),
                ),
                use_pmi_for_instant_meetings: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                    ),
                  ),
                ),
                use_pmi_for_scheduled_meetings: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Use Personal Meeting ID (PMI) when scheduling a meeting\n'),
                  ),
                ),
              }),
              v.description('Account Settings: Schedule Meeting.'),
            ),
            security: v.pipe(
              v.partial(
                v.object({
                  admin_change_name_pic: v.pipe(
                    v.boolean(),
                    v.description(
                      "Only account administrators can change a user's username and picture.",
                    ),
                  ),
                  hide_billing_info: v.pipe(
                    v.boolean(),
                    v.description('Hide billing information.'),
                  ),
                  import_photos_from_devices: v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow users to import photos from a photo library on a  device.',
                    ),
                  ),
                  password_requirement: v.pipe(
                    v.partial(
                      v.object({
                        consecutive_characters_length: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                          ),
                        ),
                        have_special_character: v.pipe(
                          v.boolean(),
                          v.description(
                            'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                          ),
                        ),
                        minimum_password_length: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(8), v.maxValue(14)),
                          v.description(
                            'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                          ),
                        ),
                        weak_enhance_detection: v.pipe(
                          v.boolean(),
                          v.description(
                            'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
                    ),
                  ),
                  sign_again_period_for_inactivity_on_client: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                    ),
                  ),
                  sign_again_period_for_inactivity_on_web: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                    ),
                  ),
                  sign_in_with_two_factor_auth: v.pipe(
                    v.picklist(['all', 'group', 'role', 'none']),
                    v.description(
                      'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
                    ),
                  ),
                  sign_in_with_two_factor_auth_groups: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                    ),
                  ),
                  sign_in_with_two_factor_auth_roles: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                    ),
                  ),
                }),
              ),
              v.description(
                '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
              ),
            ),
            telephony: v.pipe(
              v.partial(
                v.object({
                  audio_conference_info: v.pipe(
                    v.string(),
                    v.description('Third party audio conference info.'),
                  ),
                  telephony_regions: v.pipe(
                    v.partial(
                      v.object({
                        allowed_values: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'Telephony region options provided by Zoom to select from.',
                          ),
                        ),
                        selection_values: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Indicates where most of the participants call into or call from duriing a meeting.',
                    ),
                  ),
                  third_party_audio: v.pipe(
                    v.boolean(),
                    v.description(
                      'Users can join the meeting using the existing third party audio configuration.',
                    ),
                  ),
                }),
              ),
              v.description('Account Settings: Telephony.'),
            ),
            tsp: v.pipe(
              v.partial(
                v.object({
                  call_out: v.pipe(v.boolean(), v.description('Call Out')),
                  call_out_countries: v.pipe(
                    v.array(v.any()),
                    v.description('Call Out Countries/Regions'),
                  ),
                  display_toll_free_numbers: v.pipe(
                    v.boolean(),
                    v.description('Display toll-free numbers'),
                  ),
                  show_international_numbers_link: v.pipe(
                    v.boolean(),
                    v.description('Show international numbers link on the invitation email'),
                  ),
                }),
              ),
              v.description('Account Settings: TSP.'),
            ),
            zoom_rooms: v.pipe(
              v.partial(
                v.object({
                  auto_start_stop_scheduled_meetings: v.pipe(
                    v.boolean(),
                    v.description('Automatic start and stop for scheduled meetings.'),
                  ),
                  cmr_for_instant_meeting: v.pipe(
                    v.boolean(),
                    v.description('Cloud recording for instant meetings.'),
                  ),
                  force_private_meeting: v.pipe(
                    v.boolean(),
                    v.description('Shift all meetings to private.'),
                  ),
                  hide_host_information: v.pipe(
                    v.boolean(),
                    v.description('Hide host and meeting ID from private meetings.'),
                  ),
                  list_meetings_with_calendar: v.pipe(
                    v.boolean(),
                    v.description('Display meeting list with calendar integration.'),
                  ),
                  start_airplay_manually: v.pipe(
                    v.boolean(),
                    v.description('Start AirPlay service manually.'),
                  ),
                  ultrasonic: v.pipe(
                    v.boolean(),
                    v.description('Automatic direct sharing using an ultrasonic proximity signal.'),
                  ),
                  upcoming_meeting_alert: v.pipe(
                    v.boolean(),
                    v.description('Upcoming meeting alert.'),
                  ),
                  weekly_system_restart: v.pipe(
                    v.boolean(),
                    v.description('Weekly system restart.'),
                  ),
                  zr_post_meeting_feedback: v.pipe(
                    v.boolean(),
                    v.description('Zoom Room post meeting feedback.'),
                  ),
                }),
              ),
              v.description('Account Settings: Zoom Rooms.'),
            ),
          }),
        ),
        v.union([
          v.partial(
            v.object({
              authentication_options: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      default_option: v.pipe(
                        v.boolean(),
                        v.description('Authentication default option'),
                      ),
                      domains: v.pipe(v.string(), v.description('Authentication domians')),
                      id: v.pipe(v.string(), v.description('Authentication id')),
                      name: v.pipe(v.string(), v.description('Authentication name')),
                      type: v.pipe(
                        v.picklist([
                          'enforce_login',
                          'enforce_login_with_same_account',
                          'enforce_login_with_domains',
                        ]),
                        v.description(
                          ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                        ),
                      ),
                      visible: v.pipe(v.boolean(), v.description('Authentication visible')),
                    }),
                  ),
                ),
                v.description('Meeting Authentication Options'),
              ),
              meeting_authentication: v.pipe(
                v.boolean(),
                v.description('Only authenticated users can join meetings'),
              ),
            }),
          ),
          v.partial(
            v.object({
              authentication_options: v.array(
                v.partial(
                  v.object({
                    default_option: v.pipe(
                      v.boolean(),
                      v.description('Authentication default option'),
                    ),
                    domains: v.pipe(v.string(), v.description('Authentication domians')),
                    id: v.pipe(v.string(), v.description('Authentication id')),
                    name: v.pipe(v.string(), v.description('Authentication name')),
                    type: v.pipe(
                      v.picklist(['internally', 'enforce_login', 'enforce_login_with_domains']),
                      v.description('Authentication type'),
                    ),
                    visible: v.pipe(v.boolean(), v.description('Authentication visible')),
                  }),
                ),
              ),
              recording_authentication: v.pipe(
                v.boolean(),
                v.description('Only authenticated users can view cloud recordings'),
              ),
            }),
          ),
        ]),
        v.pipe(
          v.partial(
            v.object({
              admin_change_name_pic: v.pipe(
                v.boolean(),
                v.description(
                  "Only account administrators can change a user's username and picture.",
                ),
              ),
              hide_billing_info: v.pipe(v.boolean(), v.description('Hide billing information.')),
              import_photos_from_devices: v.pipe(
                v.boolean(),
                v.description('Allow users to import photos from a photo library on a  device.'),
              ),
              password_requirement: v.pipe(
                v.partial(
                  v.object({
                    consecutive_characters_length: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                      ),
                    ),
                    have_special_character: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                      ),
                    ),
                    minimum_password_length: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(8), v.maxValue(14)),
                      v.description(
                        'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                      ),
                    ),
                    weak_enhance_detection: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
                ),
              ),
              sign_again_period_for_inactivity_on_client: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                ),
              ),
              sign_again_period_for_inactivity_on_web: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                ),
              ),
              sign_in_with_two_factor_auth: v.pipe(
                v.picklist(['all', 'group', 'role', 'none']),
                v.description(
                  'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
                ),
              ),
              sign_in_with_two_factor_auth_groups: v.pipe(
                v.array(v.string()),
                v.description(
                  'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                ),
              ),
              sign_in_with_two_factor_auth_roles: v.pipe(
                v.array(v.string()),
                v.description(
                  'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                ),
              ),
            }),
          ),
          v.description(
            '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
          ),
        ),
        v.partial(
          v.object({
            meeting_security: v.partial(
              v.object({
                auto_security: v.pipe(
                  v.boolean(),
                  v.description(
                    '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                  ),
                ),
                embed_password_in_join_link: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                  ),
                ),
                encryption_type: v.pipe(
                  v.picklist(['enhanced_encryption', 'e2ee']),
                  v.description(
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  ),
                ),
                end_to_end_encrypted_meetings: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                  ),
                ),
                meeting_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                  ),
                ),
                meeting_password_requirement: v.pipe(
                  v.partial(
                    v.object({
                      consecutive_characters_length: v.union([
                        v.literal(0),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                        v.literal(8),
                      ]),
                      have_letter: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                        ),
                      ),
                      have_number: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                        ),
                      ),
                      have_special_character: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                        ),
                      ),
                      have_upper_and_lower_characters: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                        ),
                      ),
                      length: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The minimum length that the meeting/webinar passcode needs to have.',
                        ),
                      ),
                      only_allow_numeric: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must only contain numbers and no other characters.',
                        ),
                      ),
                      weak_enhance_detection: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, users will be informed if the provided passcode is weak.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                  ),
                ),
                phone_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                  ),
                ),
                pmi_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                  ),
                ),
                require_password_for_scheduled_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require a passcode for meetings which have already been scheduled.\n',
                  ),
                ),
                require_password_for_scheduled_webinar: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require a passcode for webinars which have already been scheduled.\n',
                  ),
                ),
                waiting_room: v.pipe(
                  v.boolean(),
                  v.description(
                    'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                  ),
                ),
                waiting_room_settings: v.pipe(
                  v.partial(
                    v.object({
                      participants_to_place_in_waiting_room: v.pipe(
                        v.union([v.literal(0), v.literal(1), v.literal(2)]),
                        v.description(
                          '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                        ),
                      ),
                      users_who_can_admit_participants_from_waiting_room: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                        ),
                      ),
                      whitelisted_domains_for_waiting_room: v.pipe(
                        v.string(),
                        v.description(
                          'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                        ),
                      ),
                    }),
                  ),
                  v.description('Specify the settings to be applied if waiting room is enabled.'),
                ),
                webinar_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                  ),
                ),
              }),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdSettings: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        option: v.optional(
          v.picklist([
            'meeting_authentication',
            'recording_authentication',
            'security',
            'meeting_security',
          ]),
        ),
        body: v.union([
          v.partial(
            v.object({
              email_notification: v.pipe(
                v.partial(
                  v.object({
                    alternative_host_reminder: v.pipe(
                      v.boolean(),
                      v.description(
                        'Notify when an alternative host is set or removed from a meeting.',
                      ),
                    ),
                    cancel_meeting_reminder: v.pipe(
                      v.boolean(),
                      v.description(
                        'Notify the host and participants when a meeting is cancelled.',
                      ),
                    ),
                    cloud_recording_avaliable_reminder: v.pipe(
                      v.boolean(),
                      v.description('Notify host when cloud recording is available.'),
                    ),
                    jbh_reminder: v.pipe(
                      v.boolean(),
                      v.description(
                        'Notify the host when participants join the meeting before them.',
                      ),
                    ),
                    low_host_count_reminder: v.pipe(
                      v.boolean(),
                      v.description('Notify user when host licenses are running low.'),
                    ),
                    schedule_for_reminder: v.pipe(
                      v.boolean(),
                      v.description(
                        'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                      ),
                    ),
                  }),
                ),
                v.description('Account Settings: Notification.'),
              ),
              feature: v.pipe(
                v.partial(
                  v.object({
                    meeting_capacity: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Set the maximum number of participants a host can have in a single meeting.',
                      ),
                    ),
                  }),
                ),
                v.description('Account Settings: Feature.'),
              ),
              in_meeting: v.pipe(
                v.object({
                  alert_guest_join: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Identify guest participants in a meeting or webinar.'),
                    ),
                  ),
                  allow_live_streaming: v.optional(
                    v.pipe(v.boolean(), v.description('Allow live streaming.')),
                  ),
                  allow_participants_to_rename: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
                      ),
                    ),
                  ),
                  allow_show_zoom_windows: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Show the Zoom desktop application when sharing screens. '),
                    ),
                  ),
                  annotation: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Allow participants to use annotation tools to add information to shared screens.',
                      ),
                    ),
                  ),
                  anonymous_question_answer: v.optional(
                    v.pipe(v.boolean(), v.description('Allow an anonymous Q&A in a webinar.')),
                  ),
                  attendee_on_hold: v.pipe(
                    v.optional(v.boolean(), false),
                    v.description(
                      'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                    ),
                  ),
                  auto_answer: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
                      ),
                    ),
                  ),
                  auto_saving_chat: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
                      ),
                    ),
                  ),
                  breakout_room: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Allow host to split meeting participants into separate, smaller rooms.',
                      ),
                    ),
                  ),
                  chat: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Allow meeting participants to send a message that is visible to all participants.',
                      ),
                    ),
                  ),
                  closed_caption: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
                      ),
                    ),
                  ),
                  co_host: v.optional(
                    v.pipe(v.boolean(), v.description('Allow the host to add co-hosts.')),
                  ),
                  custom_data_center_regions: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                      ),
                    ),
                  ),
                  custom_live_streaming_service: v.optional(
                    v.pipe(v.boolean(), v.description('Custom live streaming.')),
                  ),
                  custom_service_instructions: v.optional(
                    v.pipe(v.string(), v.description('Custom service instructions.')),
                  ),
                  data_center_regions: v.optional(
                    v.pipe(
                      v.union([
                        v.literal('EU'),
                        v.literal('HK'),
                        v.literal('AU'),
                        v.literal('IN'),
                        v.literal('TY'),
                        v.literal('CN'),
                        v.literal('US'),
                        v.literal('CA'),
                      ]),
                      v.description(
                        'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                      ),
                    ),
                  ),
                  dscp_audio: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(63)),
                      v.description('DSCP audio.'),
                    ),
                  ),
                  dscp_marking: v.optional(v.pipe(v.boolean(), v.description('DSCP marking.'))),
                  dscp_video: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(63)),
                      v.description('DSCP video.'),
                    ),
                  ),
                  e2e_encryption: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                      ),
                    ),
                  ),
                  entry_exit_chime: v.optional(
                    v.pipe(
                      v.picklist(['host', 'all', 'none']),
                      v.description(
                        'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
                      ),
                    ),
                  ),
                  far_end_camera_control: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Allow another user to take control of your camera during a meeting.',
                      ),
                    ),
                  ),
                  feedback: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
                      ),
                    ),
                  ),
                  file_transfer: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
                      ),
                    ),
                  ),
                  group_hd: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
                      ),
                    ),
                  ),
                  meeting_reactions: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
                      ),
                    ),
                  ),
                  original_audio: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Allow users to select original sound in their client settings.',
                      ),
                    ),
                  ),
                  p2p_connetion: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Peer to peer connection while only two people are in a meeting.',
                      ),
                    ),
                  ),
                  p2p_ports: v.optional(
                    v.pipe(v.boolean(), v.description('Peer to peer listening ports range.')),
                  ),
                  polling: v.optional(
                    v.pipe(v.boolean(), v.description('Add "Polls" to the meeting controls.')),
                  ),
                  ports_range: v.pipe(
                    v.optional(v.string(), ''),
                    v.description(
                      'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
                    ),
                  ),
                  post_meeting_feedback: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Display a thumbs up or down survey at the end of each meeting.',
                      ),
                    ),
                  ),
                  private_chat: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Allow a meeting participant to send a private message to another participant.',
                      ),
                    ),
                  ),
                  record_play_own_voice: v.optional(
                    v.pipe(v.boolean(), v.description('Record and play their own voice.')),
                  ),
                  remote_control: v.optional(
                    v.pipe(v.boolean(), v.description('Allow users to request remote control.')),
                  ),
                  request_permission_to_unmute: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
                      ),
                    ),
                  ),
                  screen_sharing: v.optional(
                    v.pipe(v.boolean(), v.description('Allow screen sharing.')),
                  ),
                  sending_default_email_invites: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Only show the default email when sending email invites.'),
                    ),
                  ),
                  show_a_join_from_your_browser_link: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
                      ),
                    ),
                  ),
                  show_meeting_control_toolbar: v.optional(
                    v.pipe(v.boolean(), v.description('Always show the meeting control toolbar.')),
                  ),
                  stereo_audio: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Allow users to select stereo audio in their client settings.'),
                    ),
                  ),
                  use_html_format_email: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Use HTML formatted email for the Outlook plugin.'),
                    ),
                  ),
                  virtual_background: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
                      ),
                    ),
                  ),
                  virtual_background_settings: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          allow_upload_custom: v.pipe(
                            v.boolean(),
                            v.description('Allow users to upload custom backgrounds.'),
                          ),
                          allow_videos: v.pipe(
                            v.boolean(),
                            v.description('Allow use of videos for virtual backgrounds.'),
                          ),
                          enable: v.pipe(v.boolean(), v.description('Enable virtual background.')),
                          files: v.array(
                            v.partial(
                              v.object({
                                id: v.pipe(
                                  v.string(),
                                  v.description('Unique identifier of the file.'),
                                ),
                                is_default: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indicates whether or not this file is the default virtual background file.',
                                  ),
                                ),
                                name: v.pipe(v.string(), v.description('File name.')),
                                size: v.pipe(v.string(), v.description('File size.')),
                                type: v.pipe(v.string(), v.description('File type.')),
                              }),
                            ),
                          ),
                        }),
                      ),
                      v.description('Settings to manage virtual background.'),
                    ),
                  ),
                  watermark: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Add a watermark when viewing a shared screen.'),
                    ),
                  ),
                  webinar_question_answer: v.optional(
                    v.pipe(v.boolean(), v.description('Allow a Q&A in a webinar.')),
                  ),
                  whiteboard: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Allow participants to share a whiteboard that includes annotation tools.',
                      ),
                    ),
                  ),
                  who_can_share_screen: v.optional(
                    v.pipe(
                      v.picklist(['host', 'all']),
                      v.description(
                        'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                      ),
                    ),
                  ),
                  who_can_share_screen_when_someone_is_sharing: v.optional(
                    v.pipe(
                      v.picklist(['host', 'all']),
                      v.description(
                        'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                      ),
                    ),
                  ),
                  workplace_by_facebook: v.optional(
                    v.pipe(v.boolean(), v.description('Workplace by facebook.')),
                  ),
                }),
                v.description('Account Settings: In Meeting.'),
              ),
              integration: v.pipe(
                v.partial(
                  v.object({
                    box: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable users who join a meeting from their mobile device to share content from their Box account.',
                      ),
                    ),
                    dropbox: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
                      ),
                    ),
                    google_calendar: v.pipe(
                      v.boolean(),
                      v.description('Enable meetings to be scheduled using Google Calendar.'),
                    ),
                    google_drive: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
                      ),
                    ),
                    kubi: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable users to control a connected Kubi device from within a Zoom meeting.',
                      ),
                    ),
                    microsoft_one_drive: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
                      ),
                    ),
                  }),
                ),
                v.description('Account Settings: Integration.'),
              ),
              profile: v.partial(
                v.object({
                  recording_storage_location: v.partial(
                    v.object({
                      allowed_values: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                        ),
                      ),
                      value: v.pipe(v.string(), v.description('Abbreviated country code.')),
                    }),
                  ),
                }),
              ),
              recording: v.pipe(
                v.partial(
                  v.object({
                    account_user_access_recording: v.pipe(
                      v.boolean(),
                      v.description(
                        'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
                      ),
                    ),
                    allow_recovery_deleted_cloud_recordings: v.pipe(
                      v.boolean(),
                      v.description(
                        'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
                      ),
                    ),
                    archive: v.pipe(
                      v.partial(
                        v.object({
                          enable: v.pipe(
                            v.boolean(),
                            v.description('Enable the archiving feature.'),
                          ),
                          settings: v.partial(
                            v.object({
                              audio_file: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Include in-meeting and/or in-webinar audio in the archive.',
                                ),
                              ),
                              cc_transcript_file: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Include closed caption or transcript in the archive.',
                                ),
                              ),
                              chat_file: v.pipe(
                                v.boolean(),
                                v.description('Include in-meeting chat in the archive.'),
                              ),
                              chat_with_sender_email: v.pipe(
                                v.boolean(),
                                v.description('Include user email in in-meeting chat file.'),
                              ),
                              video_file: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Include in-meeting and/or in-webinar video in the archive.',
                                ),
                              ),
                            }),
                          ),
                          type: v.pipe(
                            v.union([v.literal(1), v.literal(2), v.literal(3)]),
                            v.description(
                              'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
                      ),
                    ),
                    auto_delete_cmr: v.pipe(
                      v.boolean(),
                      v.description(
                        'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
                      ),
                    ),
                    auto_delete_cmr_days: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
                      ),
                    ),
                    auto_recording: v.pipe(
                      v.picklist(['local', 'cloud', 'none']),
                      v.description(
                        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                      ),
                    ),
                    cloud_recording: v.pipe(
                      v.boolean(),
                      v.description('Allow hosts to record and save the meeting in the cloud.'),
                    ),
                    cloud_recording_download: v.pipe(
                      v.boolean(),
                      v.description('Cloud recording downloads.'),
                    ),
                    cloud_recording_download_host: v.pipe(
                      v.boolean(),
                      v.description('Only the host can download cloud recordings.'),
                    ),
                    host_delete_cloud_recording: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
                      ),
                    ),
                    ip_address_access_control: v.pipe(
                      v.partial(
                        v.object({
                          enable: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                            ),
                          ),
                          ip_addresses_or_ranges: v.pipe(
                            v.string(),
                            v.description(
                              'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Setting to allow cloud recording access only from specific IP address ranges.\n',
                      ),
                    ),
                    local_recording: v.pipe(
                      v.boolean(),
                      v.description(
                        'Allow hosts and participants to record the meeting using a local file.',
                      ),
                    ),
                    prevent_host_access_recording: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
                      ),
                    ),
                    record_audio_file: v.pipe(
                      v.boolean(),
                      v.description('Record an audio only file.'),
                    ),
                    record_gallery_view: v.pipe(
                      v.boolean(),
                      v.description('Record the gallery view with a shared screen.'),
                    ),
                    record_speaker_view: v.pipe(
                      v.boolean(),
                      v.description('Record the active speaker with a shared screen.'),
                    ),
                    recording_audio_transcript: v.pipe(
                      v.boolean(),
                      v.description(
                        'Automatically transcribe the audio of the meeting or webinar to the cloud.',
                      ),
                    ),
                    recording_disclaimer: v.pipe(
                      v.boolean(),
                      v.description(
                        'Show a disclaimer to participants before a recording starts\n',
                      ),
                    ),
                    recording_password_requirement: v.pipe(
                      v.partial(
                        v.object({
                          have_letter: v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                            ),
                          ),
                          have_number: v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                            ),
                          ),
                          have_special_character: v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether or not password must contain at least one special character(!, @, #..).',
                            ),
                          ),
                          length: v.pipe(
                            v.pipe(v.number(), v.integer(), v.maxValue(10)),
                            v.description('Minimum required length for the password.'),
                          ),
                          only_allow_numeric: v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether or not password must contain only numeric characters.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
                      ),
                    ),
                    required_password_for_existing_cloud_recordings: v.pipe(
                      v.boolean(),
                      v.description('Require a passcode to access existing cloud recordings.'),
                    ),
                    save_chat_text: v.pipe(
                      v.boolean(),
                      v.description('Save the chat text from the meeting.'),
                    ),
                    show_timestamp: v.pipe(
                      v.boolean(),
                      v.description('Add a timestamp to the recording.'),
                    ),
                  }),
                ),
                v.description('Account Settings: Recording.'),
              ),
              schedule_meeting: v.pipe(
                v.object({
                  audio_type: v.pipe(
                    v.optional(v.picklist(['both', 'telephony', 'voip', 'thirdParty']), 'both'),
                    v.description(
                      'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
                    ),
                  ),
                  enforce_login: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Only Zoom users who are signed in can join meetings.'),
                    ),
                  ),
                  enforce_login_domains: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Only signed in users with a specified domain can join the meeting. ',
                      ),
                    ),
                  ),
                  enforce_login_with_domains: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Only signed in users with a specific domain can join meetings.',
                      ),
                    ),
                  ),
                  force_pmi_jbh_password: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Require a password for Personal Meetings if attendees can join before host.',
                      ),
                    ),
                  ),
                  host_video: v.optional(
                    v.pipe(v.boolean(), v.description('Start meetings with the host video on.')),
                  ),
                  join_before_host: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Allow participants to join the meeting before the host arrives.',
                      ),
                    ),
                  ),
                  meeting_password_requirement: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          consecutive_characters_length: v.union([
                            v.literal(0),
                            v.literal(4),
                            v.literal(5),
                            v.literal(6),
                            v.literal(7),
                            v.literal(8),
                          ]),
                          have_letter: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                            ),
                          ),
                          have_number: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                            ),
                          ),
                          have_special_character: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                            ),
                          ),
                          have_upper_and_lower_characters: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, the password must include both uppercase and lowercase characters.',
                            ),
                          ),
                          length: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The minimum length that the meeting/webinar password needs to have.',
                            ),
                          ),
                          only_allow_numeric: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, the password must only contain numbers and no other characters.',
                            ),
                          ),
                          weak_enhance_detection: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, users will be informed if the provided password is weak.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                      ),
                    ),
                  ),
                  not_store_meeting_topic: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Always display "Zoom Meeting" as the meeting topic.'),
                    ),
                  ),
                  participant_video: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Start meetings with the participant video on. Participants can change this setting during the meeting.',
                      ),
                    ),
                  ),
                  personal_meeting: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                      ),
                    ),
                  ),
                  require_password_for_instant_meetings: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                      ),
                    ),
                  ),
                  require_password_for_pmi_meetings: v.optional(
                    v.pipe(
                      v.picklist(['jbh_only', 'all', 'none']),
                      v.description(
                        'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                      ),
                    ),
                  ),
                  require_password_for_scheduled_meetings: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Require a password for meetings which have already been scheduled\n',
                      ),
                    ),
                  ),
                  require_password_for_scheduling_new_meetings: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                      ),
                    ),
                  ),
                  use_pmi_for_instant_meetings: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                      ),
                    ),
                  ),
                  use_pmi_for_scheduled_meetings: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Use Personal Meeting ID (PMI) when scheduling a meeting\n'),
                    ),
                  ),
                }),
                v.description('Account Settings: Schedule Meeting.'),
              ),
              security: v.pipe(
                v.partial(
                  v.object({
                    admin_change_name_pic: v.pipe(
                      v.boolean(),
                      v.description(
                        "Only account administrators can change a user's username and picture.",
                      ),
                    ),
                    hide_billing_info: v.pipe(
                      v.boolean(),
                      v.description('Hide billing information.'),
                    ),
                    import_photos_from_devices: v.pipe(
                      v.boolean(),
                      v.description(
                        'Allow users to import photos from a photo library on a  device.',
                      ),
                    ),
                    password_requirement: v.pipe(
                      v.partial(
                        v.object({
                          consecutive_characters_length: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                            ),
                          ),
                          have_special_character: v.pipe(
                            v.boolean(),
                            v.description(
                              'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                            ),
                          ),
                          minimum_password_length: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(8), v.maxValue(14)),
                            v.description(
                              'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                            ),
                          ),
                          weak_enhance_detection: v.pipe(
                            v.boolean(),
                            v.description(
                              'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
                      ),
                    ),
                    sign_again_period_for_inactivity_on_client: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                      ),
                    ),
                    sign_again_period_for_inactivity_on_web: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                      ),
                    ),
                    sign_in_with_two_factor_auth: v.pipe(
                      v.picklist(['all', 'group', 'role', 'none']),
                      v.description(
                        'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
                      ),
                    ),
                    sign_in_with_two_factor_auth_groups: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                      ),
                    ),
                    sign_in_with_two_factor_auth_roles: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
                ),
              ),
              telephony: v.pipe(
                v.partial(
                  v.object({
                    audio_conference_info: v.pipe(
                      v.string(),
                      v.description('Third party audio conference info.'),
                    ),
                    telephony_regions: v.pipe(
                      v.partial(
                        v.object({
                          selection_values: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Indicates where most of the participants call into or call from duriing a meeting.',
                      ),
                    ),
                    third_party_audio: v.pipe(
                      v.boolean(),
                      v.description(
                        'Users can join the meeting using the existing third party audio configuration.',
                      ),
                    ),
                  }),
                ),
                v.description('Account Settings Update: Telephony.'),
              ),
              tsp: v.pipe(
                v.partial(
                  v.object({
                    call_out: v.pipe(v.boolean(), v.description('Call Out')),
                    call_out_countries: v.pipe(
                      v.array(v.any()),
                      v.description('Call Out Countries/Regions'),
                    ),
                    display_toll_free_numbers: v.pipe(
                      v.boolean(),
                      v.description('Display toll-free numbers'),
                    ),
                    show_international_numbers_link: v.pipe(
                      v.boolean(),
                      v.description('Show international numbers link on the invitation email'),
                    ),
                  }),
                ),
                v.description('Account Settings: TSP.'),
              ),
              zoom_rooms: v.pipe(
                v.partial(
                  v.object({
                    auto_start_stop_scheduled_meetings: v.pipe(
                      v.boolean(),
                      v.description('Automatic start and stop for scheduled meetings.'),
                    ),
                    cmr_for_instant_meeting: v.pipe(
                      v.boolean(),
                      v.description('Cloud recording for instant meetings.'),
                    ),
                    force_private_meeting: v.pipe(
                      v.boolean(),
                      v.description('Shift all meetings to private.'),
                    ),
                    hide_host_information: v.pipe(
                      v.boolean(),
                      v.description('Hide host and meeting ID from private meetings.'),
                    ),
                    list_meetings_with_calendar: v.pipe(
                      v.boolean(),
                      v.description('Display meeting list with calendar integration.'),
                    ),
                    start_airplay_manually: v.pipe(
                      v.boolean(),
                      v.description('Start AirPlay service manually.'),
                    ),
                    ultrasonic: v.pipe(
                      v.boolean(),
                      v.description(
                        'Automatic direct sharing using an ultrasonic proximity signal.',
                      ),
                    ),
                    upcoming_meeting_alert: v.pipe(
                      v.boolean(),
                      v.description('Upcoming meeting alert.'),
                    ),
                    weekly_system_restart: v.pipe(
                      v.boolean(),
                      v.description('Weekly system restart.'),
                    ),
                    zr_post_meeting_feedback: v.pipe(
                      v.boolean(),
                      v.description('Zoom Room post meeting feedback.'),
                    ),
                  }),
                ),
                v.description('Account Settings: Zoom Rooms.'),
              ),
            }),
          ),
          v.union([
            v.pipe(
              v.partial(
                v.object({
                  authentication_option: v.pipe(
                    v.partial(
                      v.object({
                        action: v.pipe(
                          v.picklist(['update', 'delete', 'add']),
                          v.description(
                            'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                          ),
                        ),
                        default_option: v.pipe(
                          v.boolean(),
                          v.description(
                            'Specify whether you would like to set this authentication option as the default option or not.',
                          ),
                        ),
                        domains: v.pipe(
                          v.string(),
                          v.description(
                            'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
                          ),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description(
                            ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                          ),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('Unique name for the authentication option.'),
                        ),
                        type: v.pipe(
                          v.picklist([
                            'enforce_login',
                            'enforce_login_with_same_account',
                            'enforce_login_with_domains',
                          ]),
                          v.description(
                            ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Meeting Authentication Options'),
                  ),
                  meeting_authentication: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
                    ),
                  ),
                }),
              ),
              v.description(
                'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
              ),
            ),
            v.pipe(
              v.partial(
                v.object({
                  authentication_option: v.pipe(
                    v.partial(
                      v.object({
                        action: v.pipe(
                          v.picklist(['update', 'delete', 'add']),
                          v.description(
                            'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                          ),
                        ),
                        default_option: v.pipe(
                          v.boolean(),
                          v.description(
                            'Specify whether you would like to set this authentication option as the default option or not.',
                          ),
                        ),
                        domains: v.pipe(
                          v.string(),
                          v.description(
                            'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
                          ),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description(
                            ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                          ),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('Unique name for the authentication option.'),
                        ),
                        type: v.pipe(
                          v.picklist(['internally', 'enforce_login', 'enforce_login_with_domains']),
                          v.description(
                            'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
                          ),
                        ),
                      }),
                    ),
                    v.description('Specify the authentication options for this account.'),
                  ),
                  recording_authentication: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
                    ),
                  ),
                }),
              ),
              v.description(
                'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
              ),
            ),
          ]),
          v.partial(
            v.object({
              meeting_security: v.partial(
                v.object({
                  auto_security: v.pipe(
                    v.boolean(),
                    v.description(
                      '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                    ),
                  ),
                  embed_password_in_join_link: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                    ),
                  ),
                  encryption_type: v.pipe(
                    v.picklist(['enhanced_encryption', 'e2ee']),
                    v.description(
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                    ),
                  ),
                  end_to_end_encrypted_meetings: v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                    ),
                  ),
                  meeting_password: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                    ),
                  ),
                  meeting_password_requirement: v.pipe(
                    v.partial(
                      v.object({
                        consecutive_characters_length: v.union([
                          v.literal(0),
                          v.literal(4),
                          v.literal(5),
                          v.literal(6),
                          v.literal(7),
                          v.literal(8),
                        ]),
                        have_letter: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                          ),
                        ),
                        have_number: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                          ),
                        ),
                        have_special_character: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                          ),
                        ),
                        have_upper_and_lower_characters: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                          ),
                        ),
                        length: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The minimum length that the meeting/webinar passcode needs to have.',
                          ),
                        ),
                        only_allow_numeric: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the passcode must only contain numbers and no other characters.',
                          ),
                        ),
                        weak_enhance_detection: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, users will be informed if the provided passcode is weak.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                    ),
                  ),
                  phone_password: v.pipe(
                    v.boolean(),
                    v.description(
                      'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                    ),
                  ),
                  pmi_password: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                    ),
                  ),
                  require_password_for_scheduled_meeting: v.pipe(
                    v.boolean(),
                    v.description(
                      'Require a passcode for meetings which have already been scheduled.\n',
                    ),
                  ),
                  require_password_for_scheduled_webinar: v.pipe(
                    v.boolean(),
                    v.description(
                      'Require a passcode for webinars which have already been scheduled.\n',
                    ),
                  ),
                  waiting_room: v.pipe(
                    v.boolean(),
                    v.description(
                      'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                    ),
                  ),
                  waiting_room_settings: v.pipe(
                    v.partial(
                      v.object({
                        participants_to_place_in_waiting_room: v.pipe(
                          v.union([v.literal(0), v.literal(1), v.literal(2)]),
                          v.description(
                            '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                          ),
                        ),
                        users_who_can_admit_participants_from_waiting_room: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                          ),
                        ),
                        whitelisted_domains_for_waiting_room: v.pipe(
                          v.string(),
                          v.description(
                            'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                          ),
                        ),
                      }),
                    ),
                    v.description('Specify the settings to be applied if waiting room is enabled.'),
                  ),
                  webinar_password: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                    ),
                  ),
                }),
              ),
            }),
          ),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdSettingsVirtualBackgrounds: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('Unique identifier of the file.')),
          is_default: v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether or not this file is the default virtual background file.',
            ),
          ),
          name: v.pipe(v.string(), v.description('File name.')),
          size: v.pipe(v.string(), v.description('File size.')),
          type: v.pipe(v.string(), v.description('File type.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdSettingsVirtualBackgrounds: t.procedure
    .input(v.object({ accountId: v.string(), file_ids: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdSipTrunkCalloutCountries: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(
      v.partial(
        v.object({
          callout_countries: v.array(
            v.partial(
              v.object({
                code: v.pipe(v.string(), v.description('Country code.')),
                id: v.pipe(v.string(), v.description('Two letter country Id.')),
                name: v.pipe(v.string(), v.description('Name of the country.')),
              }),
            ),
          ),
          total_records: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of records returned.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdSipTrunkCalloutCountries: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        callout_countries: v.pipe(
          v.pipe(
            v.array(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('Two letter country code of the  call-out country.'),
                ),
              }),
            ),
            v.minLength(1),
            v.maxLength(30),
          ),
          v.description('List of callout countries.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          callout_countries: v.pipe(
            v.array(
              v.partial(
                v.object({
                  code: v.pipe(v.string(), v.description('Country code for Phone number.')),
                  id: v.pipe(v.string(), v.description('Country ID.')),
                  name: v.pipe(v.string(), v.description('Name of the country.')),
                }),
              ),
            ),
            v.description('List of Call-out countries.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdSipTrunkCalloutCountriesCountryId: t.procedure
    .input(v.object({ accountId: v.string(), countryId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdSipTrunkInternalNumbers: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        next_page_token: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        internal_numbers: v.optional(
          v.array(
            v.object({
              allow_for_external_meetings: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Control whether the number can be used to attend 3rd party meetings.',
                  ),
                ),
              ),
              allow_join: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                  ),
                ),
              ),
              country: v.pipe(v.string(), v.description('Two letter country code of the country.')),
              display_number: v.pipe(
                v.string(),
                v.description(
                  'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                ),
              ),
              labels: v.pipe(
                v.string(),
                v.description('A short description for the phone number.'),
              ),
              languages: v.pipe(
                v.picklist(['en-GB', 'en-US', 'de-DE']),
                v.description(
                  'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                ),
              ),
              number: v.pipe(v.string(), v.description('Phone number in E164 format.')),
              type: v.pipe(
                v.union([v.literal(0), v.literal(1)]),
                v.description(
                  'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                ),
              ),
              visible: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
                  ),
                ),
              ),
            }),
          ),
        ),
        next_page_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            ),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 30),
          v.description(
            'The number of records that you specified to get in the response per page.',
          ),
        ),
        total_records: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of records returned.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdSipTrunkInternalNumbers: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        internal_numbers: v.optional(
          v.pipe(
            v.array(
              v.object({
                allow_for_external_meetings: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Control whether the number can be used to attend 3rd party meetings.',
                    ),
                  ),
                ),
                allow_join: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                    ),
                  ),
                ),
                country: v.pipe(
                  v.string(),
                  v.description('Two letter country code of the country.'),
                ),
                display_number: v.pipe(
                  v.string(),
                  v.description(
                    'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                  ),
                ),
                labels: v.pipe(
                  v.string(),
                  v.description('A short description for the phone number.'),
                ),
                languages: v.pipe(
                  v.picklist(['en-GB', 'en-US', 'de-DE']),
                  v.description(
                    'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                  ),
                ),
                number: v.pipe(v.string(), v.description('Phone number in E164 format.')),
                type: v.pipe(
                  v.union([v.literal(0), v.literal(1)]),
                  v.description(
                    'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                  ),
                ),
                visible: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
                    ),
                  ),
                ),
              }),
            ),
            v.minLength(1),
            v.maxLength(30),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          internal_numbers: v.array(
            v.object({
              allow_for_external_meetings: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Control whether the number can be used to attend 3rd party meetings.',
                  ),
                ),
              ),
              allow_join: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                  ),
                ),
              ),
              country: v.pipe(v.string(), v.description('Two letter country code of the country.')),
              display_number: v.pipe(
                v.string(),
                v.description(
                  'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                ),
              ),
              id: v.optional(
                v.pipe(v.string(), v.description('Unique identifier of the internal number.')),
              ),
              labels: v.pipe(
                v.string(),
                v.description('A short description for the phone number.'),
              ),
              languages: v.pipe(
                v.picklist(['en-GB', 'en-US', 'de-DE']),
                v.description(
                  'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                ),
              ),
              number: v.pipe(v.string(), v.description('Phone number in E164 format.')),
              type: v.pipe(
                v.union([v.literal(0), v.literal(1)]),
                v.description(
                  'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                ),
              ),
              visible: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
                  ),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdSipTrunkInternalNumbersNumberId: t.procedure
    .input(v.object({ accountId: v.string(), numberId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdSipTrunkNumbers: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        phone_numbers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Phone number(s) to be assigned to the sub account.'),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdSipTrunkNumbers: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdSipTrunkSettings: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        enable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable or delete the configuration.<br> The values can be one of the following:<br> `true`: Enable configuration.<br> `false`: Delete configuration',
            ),
          ),
        ),
        show_callout_internal_number: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If the value of this option is set to `true`, the call-out numbers provided by the Zoom carrier partners will be displayed in the account's list of available call-out numbers in the Zoom Web Portal and Zoom Client.",
            ),
          ),
        ),
        show_zoom_provided_callout_countries: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "If the value of this option is set to `0`, the call-out countries list provided by Zoom will be [displayed](https://support.zoom.us/hc/en-us/articles/200942859-Using-telephone-call-out) in the account's list of available call-out countries. \n\nIf the value of this option is set to `1`, the Zoom provided call-out countries will be hidden from the user's account.<br> \n\nIf the value of this option is set to `2`, all Zoom provided countries will be deleted and only internal countries (provided by carrier partners) will be used.",
            ),
          ),
        ),
        show_zoom_provided_numbers: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1), v.literal(2)]),
            v.description(
              "If the value of this option is set to `0`, the numbers provided by Zoom will be displayed in the account's list of available call-out and call-in numbers in the Zoom Web Portal and Zoom Client. \n\nIf the value of this option is set to `1`, the Zoom provided numbers will be shown in the Zoom Web Portal but will not be used unless specified by the user.<br> \n\nIf the value of this option is set to `2`, all Zoom provided numbers will be deleted and only internal numbers (provided by carrier partners) will be used.",
            ),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdSipTrunkTrunks: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(
      v.partial(
        v.object({
          sip_trunks: v.array(
            v.partial(
              v.object({
                dnis: v.pipe(v.string(), v.description('DNIS of the SIP trunk.')),
                id: v.pipe(v.string(), v.description('Unique identifier of the sip trunk.')),
                name: v.pipe(v.string(), v.description('Name assigned to the SIP trunk.')),
                number_prefix: v.pipe(
                  v.string(),
                  v.description('Prefix of the SIP Connected Audio phone number.'),
                ),
                outbound_caller_id: v.pipe(
                  v.string(),
                  v.description('Outbound caller Id assigned to the trunk.'),
                ),
                sip_server_address: v.pipe(
                  v.string(),
                  v.description('IP address or domain of the SIP trunk.'),
                ),
              }),
            ),
          ),
          total_records: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of records returned. '),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdSipTrunkTrunks: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        sip_trunks: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    dnis: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(8)),
                      v.description(
                        'DNIS of the sub account. The prefix of the DNIS (i.e. the first five digits of the DNIS value) must match the DNIS prefix of the master account. To retrieve the DNIS prefix of a master account\'s SIP Trunk, use the List SIP Trunks API and refer to the first five digits in the `dnis` value. \n\nFor example, if the DNIS of the master account is 1888812345, the DNIS of the sub account must comprise of "18888" + "random_number". The maximum allowed length of the DNIS is 8.',
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'Unique identifier of the SIP trunk that will be assigned to the sub account. The value of this field can be retrieved by listing the SIP Trunks of a master account using List SIP Trunks API.',
                      ),
                    ),
                    outbound_caller_id: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(32)),
                      v.description('Assign an outbound caller Id to the trunk.'),
                    ),
                  }),
                ),
              ),
              v.minLength(1),
              v.maxLength(30),
            ),
            v.description('Array of one or more SIP Trunk objects. '),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          sip_trunks: v.array(
            v.partial(
              v.object({
                dnis: v.pipe(
                  v.string(),
                  v.description('DNIS - identifier for the SIP trunk enabled account.'),
                ),
                id: v.pipe(v.string(), v.description('Unique identifier of the SIP trunk.')),
                name: v.pipe(v.string(), v.description('Name of the SIP trunk.')),
                number_prefix: v.pipe(
                  v.string(),
                  v.description(
                    'If the value of this field is `"0"`, it means that all the calls will be routed through this special line. All other values indicate the prefix of the phone number.',
                  ),
                ),
                sip_server_address: v.pipe(
                  v.string(),
                  v.description('IP Address or domain of the SIP trunk.'),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdSipTrunkTrunksTrunkId: t.procedure
    .input(v.object({ accountId: v.string(), trunkId: v.string() }))
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdTrustedDomains: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(
      v.partial(
        v.object({
          trusted_domains: v.pipe(v.array(v.string()), v.description('List of trusted domains')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdUsersUserIdAccount: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        userId: v.string(),
        account_id: v.pipe(
          v.string(),
          v.description('The Account ID of the account to which you would like move the user to.'),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
