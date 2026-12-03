import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['global'],
      summary: 'List global resources',
      successDescription: 'Return Status OK and/or resource list',
    })
    .input(
      type({
        'hypermedia?': type("'yes' | 'no'"),
        'content-type?': type("'application/json' | 'text/html' | 'text/xml' | 'application/xml'"),
      }),
    )
    .output(type({ 'status?': "'OK'" })),
  getAnnouncements: oc
    .route({
      method: 'GET',
      path: '/announcements',
      tags: ['announcements'],
      summary: 'List global announcements',
      successDescription: 'Return Status OK and/or resource list',
    })
    .output(Paths1GetResponses200ContentApplication1jsonSchema),
  postAnnouncements: oc
    .route({
      method: 'POST',
      path: '/announcements',
      tags: ['announcements'],
      summary: 'Add a new announcement audio file',
      successStatus: 201,
      successDescription: 'File created on filesystem.',
    })
    .output(
      type({
        'announcement?': type({
          'creation_date?': 'string',
          'description?': 'string',
          'file_internal?': 'string',
          'filename?': 'string',
          'id?': 'string',
          'size?': 'number.integer',
          'src_ip_address?': 'string',
          'url?': type({ 'download?': 'string', 'href?': 'string', 'title?': 'string' }),
        }),
      }),
    ),
  getAreacodes: oc.route({
    method: 'GET',
    path: '/areacodes',
    tags: ['areacodes'],
    summary: 'List areacodes',
  }),
  getBilling: oc.route({
    method: 'GET',
    path: '/billing',
    tags: ['billing'],
    summary: 'List global billing detail',
  }),
  getCalls: oc
    .route({
      method: 'GET',
      path: '/calls',
      tags: ['calls'],
      summary: 'Validate a phone number by calling it once',
    })
    .input(
      type({
        'validate?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(Paths1GetResponses200ContentApplication1jsonSchema),
  postCalls: oc
    .route({
      method: 'POST',
      path: '/calls',
      tags: ['calls'],
      summary: 'Create phone calls with or without announcements and scheduled hangups',
      successStatus: 202,
      successDescription: 'Call creation request accepted.',
    })
    .input(
      type({
        'announcement_at?': type('string').describe(
          'is in seconds. Just take 120 secs away from the hangup_at time for a announcement to be played 2 mins before the end of the call. If provided announcement_id is required\n',
        ),
        'announcement_id?': type('string').describe(
          'is the announcement id (from https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}) to play for example “your call is about to end in 2 mins”. We only allow a wav file, but we may allow "words", which will use SureVoIP provided text to speech. If provided announcement_at is required\n',
        ),
        caller_id: type('string').describe('The caller ID to show the b leg (to).'),
        from: type('string').describe(
          'The person making the call, i.e the a leg. This person must answer in order for the b leg to be rung',
        ),
        'hangup_announcement_id?': type('string').describe(
          'the id of a thank you announcement or similar. You can manage these as you would with any RESTful resource at https://api.surevoip.co.uk/announcements and https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}. It will be played at the end of the call at hangup. If provided hangup_at is required.\n',
        ),
        'hangup_at?': type('string').describe(
          'length in seconds from when the call is *answered* to when the system hangs up. If "hangup_announcement_id" is present, this will be played at hangup\n',
        ),
        'options?': type({
          'a_leg_caller_id?': type('string').describe(
            'Change the caller ID shown to the a leg (from)',
          ),
          'a_leg_only?': type('number.integer').describe(
            'Do not ring the "to" number, only the from and show "caller_id"',
          ),
          'cancel_key?': type('number.integer').describe(
            'The phone keypad number to press to hangup the call and not place the second leg of the call. Default 2',
          ),
          'connect_key?': type('number.integer').describe(
            'The phone keypad number to press in order to place the call to the b leg, i.e. press to confirm. Default 1',
          ),
          'play_audio?': type(
            type({
              'announcement_id?': type('string').describe(
                'Id of announcement audio file which will play to the a leg of the call, i.e. the person that must answer the call first. This plays one or more audio files you have uploaded. The use case being you want to play audio to let the a leg of the call know what the call is about. Imagine a call center agent needs to know that they are calling a customer. These audio files may play a customer account number to the agent for example. \nHave lots of audio files in this array to build up a message\n',
              ),
            }),
          ).array(),
        }),
        to: type('string').describe('The b leg of the call, i.e. the person you are calling'),
      }),
    )
    .output(type({ 'Call?': 'string', 'Location?': 'string' })),
  getCharges: oc.route({
    method: 'GET',
    path: '/charges',
    tags: ['charges'],
    summary: 'List charges',
  }),
  postCharges: oc.route({
    method: 'POST',
    path: '/charges',
    tags: ['charges'],
    summary: 'Create charges for invoices',
    successStatus: 201,
    successDescription: 'Created,',
  }),
  getContacts: oc.route({
    method: 'GET',
    path: '/contacts',
    tags: ['contacts'],
    summary: 'List contacts',
  }),
  getCustomers: oc.route({
    method: 'GET',
    path: '/customers',
    tags: ['customers'],
    summary: 'List all customers or find your own account',
  }),
  getCustomersAccount: oc
    .route({
      method: 'GET',
      path: '/customers/{account}',
      tags: ['customers'],
      summary: 'Represents a customer',
      successDescription: 'Found',
    })
    .input(
      type({
        account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'address?': 'string',
        'balance?': 'number.integer',
        'city?': 'string',
        'company_name?': 'string',
        'company_website?': 'string',
        'country?': 'string',
        'creditlimit?': 'string',
        'email?': 'string',
        'fax?': 'string',
        'firstname?': 'string',
        'lastname?': 'string',
        'phone?': 'string',
        'postcode?': 'string',
        'state?': 'string',
        'username?': 'number.integer',
      }),
    ),
  getCustomersAccountAnnouncements: oc
    .route({
      method: 'GET',
      path: '/customers/{account}/announcements',
      tags: ['announcements'],
      summary: 'List of announcement audio files',
    })
    .input(
      type({
        account: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'list?': type(Paths1announcementsPostResponses201ContentApplication1jsonSchema).array(),
      }),
    ),
  getCustomersAccountAnnouncementsAnnouncementId: oc
    .route({
      method: 'GET',
      path: '/customers/{account}/announcements/{announcement_id}',
      tags: ['announcements'],
      summary: 'Represents an announcement audio file',
    })
    .input(type({ announcement_id: type('string') }))
    .output(Paths1announcementsPostResponses201ContentApplication1jsonSchema),
  deleteCustomersAccountAnnouncementsAnnouncementId: oc.route({
    method: 'DELETE',
    path: '/customers/{account}/announcements/{announcement_id}',
    tags: ['announcements'],
    summary: 'Delete an announcement audio file',
    successStatus: 204,
  }),
  getFaxes: oc.route({
    method: 'GET',
    path: '/faxes',
    tags: ['faxes'],
    summary: 'List global ongoing faxes',
  }),
  getHosted: oc.route({
    method: 'GET',
    path: '/hosted',
    tags: ['hosted'],
    summary: 'List Hosted VoIP domains',
  }),
  getIpAddress: oc.route({
    method: 'GET',
    path: '/ip-address',
    tags: ['support'],
    summary: 'Return the IP address from where your API request originated',
  }),
  getMobile: oc.route({
    method: 'GET',
    path: '/mobile',
    tags: ['mobile'],
    summary: 'List mobile accounts',
  }),
  getNumbers: oc.route({
    method: 'GET',
    path: '/numbers',
    tags: ['numbers'],
    summary: 'List available SureVoIP Ofcom number allocations for purchase',
  }),
  getNumbersAreacodes: oc
    .route({
      method: 'GET',
      path: '/numbers/areacodes',
      tags: ['areacodes'],
      summary: 'Search available numbers by areacode',
      description: 'You can search by area name, area code or filter using both.\n',
    })
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: 'string',
      }),
    ),
  getPartners: oc.route({
    method: 'GET',
    path: '/partners',
    tags: ['partners'],
    summary: 'List SureVoIP Partner accounts',
  }),
  getPorting: oc.route({
    method: 'GET',
    path: '/porting',
    tags: ['porting'],
    summary: 'List ported numbers',
  }),
  getServiceStatus: oc.route({
    method: 'GET',
    path: '/service-status',
    tags: ['support'],
    summary: 'List all Service Status messages',
  }),
  getSip: oc.route({
    method: 'GET',
    path: '/sip',
    tags: ['sip'],
    summary: 'List all SIP accounts',
  }),
  getSms: oc.route({ method: 'GET', path: '/sms', tags: ['sms'], summary: 'List SMS' }),
  postSupportEcho: oc.route({
    method: 'POST',
    path: '/support/echo',
    tags: ['echo'],
    summary: 'Return your POSTed data for testing',
  }),
  getTopups: oc.route({
    method: 'GET',
    path: '/topups',
    tags: ['topups'],
    summary: 'List all account credit topups',
  }),
}
