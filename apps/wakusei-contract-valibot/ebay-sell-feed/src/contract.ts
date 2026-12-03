import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CreateInventoryTaskRequestSchema,
  CreateOrderTaskRequestSchema,
  CreateServiceMetricsTaskRequestSchema,
  CreateTaskRequestSchema,
  CreateUserScheduleRequestSchema,
  CustomerServiceMetricTaskCollectionSchema,
  InventoryTaskCollectionSchema,
  InventoryTaskSchema,
  OrderTaskCollectionSchema,
  OrderTaskSchema,
  ScheduleTemplateCollectionSchema,
  ScheduleTemplateResponseSchema,
  ServiceMetricsTaskSchema,
  TaskCollectionSchema,
  TaskSchema,
  UserScheduleCollectionSchema,
  UserScheduleResponseSchema,
} from './components'

export const contract = {
  getCustomerServiceMetricTask: oc
    .route({
      method: 'GET',
      path: '/customer_service_metric_task',
      tags: ['customer_service_metric_task'],
      description:
        'Use this method to return an array of customer service metric tasks. You can limit the tasks returned by specifying a date range. </p> <p> <span class="tablenote"><strong>Note:</strong> You can pass in either the <code>look_back_days </code>or<code> date_range</code>, but not both.</span></p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        date_range: v.optional(v.string()),
        feed_type: v.optional(v.string()),
        limit: v.optional(v.string()),
        look_back_days: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(CustomerServiceMetricTaskCollectionSchema),
  postCustomerServiceMetricTask: oc
    .route({
      method: 'POST',
      path: '/customer_service_metric_task',
      tags: ['customer_service_metric_task'],
      description:
        '<p>Use this method to create a customer service metrics download task with filter criteria for the customer service metrics report. When using this method, specify the <strong>feedType</strong> and <strong>filterCriteria</strong> including both <strong>evaluationMarketplaceId</strong> and <strong>customerServiceMetricType</strong> for the report. The method returns the location response header containing the call URI to use with <strong>getCustomerServiceMetricTask</strong> to retrieve status and details on the task.</p><p>Only CURRENT Customer Service Metrics reports can be generated with the Sell Feed API. PROJECTED reports are not supported at this time. See the <a href="/api-docs/sell/analytics/resources/customer_service_metric/methods/getCustomerServiceMetric">getCustomerServiceMetric</a> method document in the Analytics API for more information about these two types of reports.</p><p><span class="tablenote"><strong>Note:</strong> Before calling this API, retrieve the summary of the seller\'s performance and rating for the customer service metric by calling <strong>getCustomerServiceMetric</strong> (part of the <a href="/api-docs/sell/analytics/resources/methods">Analytics API</a>). You can then populate the create task request fields with the values from the response. This technique eliminates failed tasks that request a report for a <strong>customerServiceMetricType</strong> and <strong>evaluationMarketplaceId</strong> that are without evaluation.</span></p>',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(CreateServiceMetricsTaskRequestSchema),
  getCustomerServiceMetricTaskTaskId: oc
    .route({
      method: 'GET',
      path: '/customer_service_metric_task/{task_id}',
      tags: ['customer_service_metric_task'],
      description:
        '<p>Use this method to retrieve customer service metric task details for the specified task. The input is <strong>task_id</strong>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ task_id: v.string() }))
    .output(ServiceMetricsTaskSchema),
  getInventoryTask: oc
    .route({
      method: 'GET',
      path: '/inventory_task',
      tags: ['inventory_task'],
      description:
        'This method searches for multiple tasks of a specific feed type, and includes date filters and pagination.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        feed_type: v.optional(v.string()),
        schedule_id: v.optional(v.string()),
        look_back_days: v.optional(v.string()),
        date_range: v.optional(v.string()),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(InventoryTaskCollectionSchema),
  postInventoryTask: oc
    .route({
      method: 'POST',
      path: '/inventory_task',
      tags: ['inventory_task'],
      description:
        'This method creates an inventory-related download task for a specified feed type with optional filter criteria. When using this method, specify the <strong>feedType</strong>. <br/><br/>This method returns the location response header containing the <strong>getInventoryTask</strong> call URI to retrieve the inventory task you just created. The URL includes the eBay-assigned task ID, which you can use to reference the inventory task.<br/><br/>To retrieve the status of the task, use the <strong>getInventoryTask</strong> method to retrieve a single task ID or the <strong>getInventoryTasks</strong> method to retrieve multiple task IDs.<p> <span class="tablenote"><strong>Note:</strong> The scope depends on the feed type. An error message results when an unsupported scope or feed type is specified.</span></p>Presently, this method supports Active Inventory Report. The <strong>ActiveInventoryReport</strong> returns a report that contains price and quantity information for all of the active listings for a specific seller. A seller can use this information to maintain their inventory on eBay.',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(CreateInventoryTaskRequestSchema),
  getInventoryTaskTaskId: oc
    .route({
      method: 'GET',
      path: '/inventory_task/{task_id}',
      tags: ['inventory_task'],
      description:
        'This method retrieves the task details and status of the specified inventory-related task. The input is <strong>task_id</strong>.',
      successDescription: 'Success',
    })
    .input(v.object({ task_id: v.string() }))
    .output(InventoryTaskSchema),
  getOrderTask: oc
    .route({
      method: 'GET',
      path: '/order_task',
      tags: ['order_task'],
      description:
        'This method returns the details and status for an array of order tasks based on a specified <strong>feed_type</strong> or <strong>schedule_id</strong>. Specifying both <strong>feed_type</strong> and <strong>schedule_id</strong> results in an error. Since schedules are based on feed types, you can specify a schedule (<strong>schedule_id</strong>) that returns the needed <strong>feed_type</strong>.<br /><br />If specifying the <strong>feed_type</strong>, limit which order tasks are returned by specifying filters such as the creation date range or period of time using <strong>look_back_days</strong>. <br /><br />If specifying a <strong>schedule_id</strong>, the schedule template (that the <strong>schedule_id</strong> is based on) determines which order tasks are returned (see <strong>schedule_id</strong> for additional information). Each <strong>schedule_id</strong> applies to one <strong>feed_type</strong>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        date_range: v.optional(v.string()),
        feed_type: v.optional(v.string()),
        limit: v.optional(v.string()),
        look_back_days: v.optional(v.string()),
        offset: v.optional(v.string()),
        schedule_id: v.optional(v.string()),
      }),
    )
    .output(OrderTaskCollectionSchema),
  postOrderTask: oc
    .route({
      method: 'POST',
      path: '/order_task',
      tags: ['order_task'],
      description:
        'This method creates an order download task with filter criteria for the order report. When using this method, specify the <b> feedType</b>, <b> schemaVersion</b>, and <b> filterCriteria</b> for the report. The method returns the <b> location</b> response header containing the getOrderTask call URI to retrieve the order task you just created. The URL includes the eBay-assigned task ID, which you can use to reference the order task. <br /><br />To retrieve the status of the task, use the <b> getOrderTask</b> method to retrieve a single task ID or the <b>getOrderTasks</b> method to retrieve multiple order task IDs.<p> <span class="tablenote"><strong>Note:</strong> The scope depends on the feed type. An error message results when an unsupported scope or feed type is specified.</span></p><p>The following list contains this method\'s authorization scope and its corresponding feed type:<ul><li>https://api.ebay.com/oauth/api_scope/sell.fulfillment: LMS_ORDER_REPORT</li></ul> </p><p>For details about how this method is used, see <a href="/api-docs/sell/static/feed/general-feed-tasks.html">General feed types</a> in the Selling Integration Guide. <p> <span class="tablenote"><strong>Note:</strong> At this time, the <strong>createOrderTask</strong> method only supports order creation date filters and not modified order date filters. Do not include the <strong>modifiedDateRange</strong> filter in your request payload.</span></p>',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(CreateOrderTaskRequestSchema),
  getOrderTaskTaskId: oc
    .route({
      method: 'GET',
      path: '/order_task/{task_id}',
      tags: ['order_task'],
      description:
        'This method retrieves the task details and status of the specified task. The input is <strong>task_id</strong>. <p>For details about how this method is used, see <a href="/api-docs/sell/static/orders/generating-and-retrieving-order-reports.html">Working with Order Feeds</a> in the Selling Integration Guide.  </p>',
      successDescription: 'Success',
    })
    .input(v.object({ task_id: v.string() }))
    .output(OrderTaskSchema),
  getSchedule: oc
    .route({
      method: 'GET',
      path: '/schedule',
      tags: ['schedule'],
      description:
        'This method retrieves an array containing the details and status of all schedules based on the specified <strong>feed_type</strong>. Use this method to find a schedule if you do not know the <strong>schedule_id</strong>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        feed_type: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(UserScheduleCollectionSchema),
  postSchedule: oc
    .route({
      method: 'POST',
      path: '/schedule',
      tags: ['schedule'],
      description:
        'This method creates a schedule, which is a subscription to the specified schedule template. A schedule periodically generates a report for the <strong>feedType</strong> specified by the template. Specify the same <strong>feedType</strong> as the <strong>feedType</strong> of the associated schedule template. When creating the schedule, if available from the template, you can specify a preferred trigger hour, day of the week, or day of the month. These and other fields are conditionally available as specified by the template.<p> <span class="tablenote"><strong>Note:</strong> Make sure to include all fields required by the schedule template (<strong>scheduleTemplateId</strong>). Call the <strong>getScheduleTemplate</strong> method (or the <strong>getScheduleTemplates</strong> method), to find out which fields are required or optional. If a field is optional and a default value is provided by the template, the default value will be used if omitted from the payload.</span></p>A successful call returns the location response header containing the <strong>getSchedule</strong> call URI to retrieve the schedule you just created. The URL includes the eBay-assigned schedule ID, which you can use to reference the schedule task. <br /><br />To retrieve the details of the create schedule task, use the <strong>getSchedule</strong> method for a single schedule ID or the <strong>getSchedules</strong> method to retrieve all schedule details for the specified <strong>feed_type</strong>. The number of schedules for each feedType is limited. Error code 160031 is returned when you have reached this maximum.<p> <span class="tablenote"><strong>Note:</strong> Except for schedules with a HALF-HOUR frequency, all schedules will ideally run at the start of each hour (\'00\' minutes). Actual start time may vary time may vary due to load and other factors.</span></p>',
      successStatus: 201,
    })
    .input(CreateUserScheduleRequestSchema)
    .output(v.object({})),
  getScheduleScheduleId: oc
    .route({
      method: 'GET',
      path: '/schedule/{schedule_id}',
      tags: ['schedule'],
      description:
        'This method retrieves schedule details and status of the specified schedule. Specify the schedule to retrieve using the <strong>schedule_id</strong>. Use the <strong>getSchedules</strong> method to find a schedule if you do not know the <strong>schedule_id</strong>.',
      successDescription: 'Success',
    })
    .input(v.object({ schedule_id: v.string() }))
    .output(UserScheduleResponseSchema),
  putScheduleScheduleId: oc
    .route({
      method: 'PUT',
      path: '/schedule/{schedule_id}',
      tags: ['schedule'],
      description:
        'This method updates an existing schedule. Specify the schedule to update using the <strong>schedule_id</strong> path parameter. If the schedule template has changed after the schedule was created or updated, the input will be validated using the changed template.<p> <span class="tablenote"><strong>Note:</strong> Make sure to include all fields required by the schedule template (<strong>scheduleTemplateId</strong>). Call the <strong>getScheduleTemplate</strong> method (or the <strong>getScheduleTemplates</strong> method), to find out which fields are required or optional. If you do not know the <strong>scheduleTemplateId</strong>, call the <strong>getSchedule</strong> method to find out.</span></p>',
      successStatus: 204,
    })
    .input(
      v.object({
        schedule_id: v.string(),
        preferredTriggerDayOfMonth: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The preferred day of the month to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for monthly schedules. The last day of the month is used for numbers larger than the actual number of days in the month. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. <br /><br /><b>Minimum: </b>1<b><br /><br /><b>Maximum: </b>31',
            ),
          ),
        ),
        preferredTriggerDayOfWeek: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The preferred day of the week to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for weekly schedules. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:DayOfWeekEnum'>eBay API documentation</a>",
            ),
          ),
        ),
        preferredTriggerHour: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The preferred two-digit hour of the day to trigger the schedule. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. <br /><br /><b>Format:</b> UTC <code>hhZ</code><br /><br />For example, the following represents 11:00 am UTC:<code> 11Z</code><br /><br /><b>Minimum: </b><code>00Z</code><b><br /><br /><b>Maximum: </b><code>23Z</code>',
            ),
          ),
        ),
        scheduleEndDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp on which the schedule (report generation) ends. After this date, the schedule status becomes <code>INACTIVE</code>. <br /><br />Use this field, if available, to end the schedule in the future. This value must be later than <strong>scheduleStartDate</strong> (if supplied). This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents UTC October 10, 2021 at 10:00 AM:<br /><code> 2021-10-10T10Z</code>',
            ),
          ),
        ),
        scheduleName: v.optional(
          v.pipe(
            v.string(),
            v.description('The schedule name assigned by the user for the created schedule.'),
          ),
        ),
        scheduleStartDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp to start generating the report. After this timestamp, the schedule status becomes active until either the <strong>scheduleEndDate</strong> occurs or the <strong>scheduleTemplateId</strong> becomes inactive. <br /><br />Use this field, if available, to start the schedule in the future but before the <strong>scheduleEndDate</strong> (if supplied). This field is available as specified by the template <strong>(scheduleTemplateId)</strong>.  The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents a schedule start date of UTC October 01, 2020 at 12:00 PM:<br /><code> 2020-01-01T12Z</code>',
            ),
          ),
        ),
        schemaVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The schema version of the feedType for the schedule. This field is required if the <strong>feedType</strong> has a schema version. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.',
            ),
          ),
        ),
      }),
    ),
  deleteScheduleScheduleId: oc
    .route({
      method: 'DELETE',
      path: '/schedule/{schedule_id}',
      tags: ['schedule'],
      description:
        'This method deletes an existing schedule. Specify the schedule to delete using the <strong>schedule_id</strong> path parameter.',
      successStatus: 204,
    })
    .input(v.object({ schedule_id: v.string() })),
  getScheduleScheduleIdDownloadResultFile: oc
    .route({
      method: 'GET',
      path: '/schedule/{schedule_id}/download_result_file',
      tags: ['schedule'],
      description:
        'This method downloads the latest result file generated by the schedule. The response of this call is a compressed or uncompressed CSV, XML, or JSON file, with the applicable file extension (for example: csv.gz). Specify the <strong>schedule_id</strong> path parameter to download its last generated file.',
      successDescription: 'Success',
    })
    .input(v.object({ schedule_id: v.string() })),
  getScheduleTemplate: oc
    .route({
      method: 'GET',
      path: '/schedule_template',
      tags: ['schedule'],
      description:
        'This method retrieves an array containing the details and status of all schedule templates based on the specified <strong>feed_type</strong>. Use this method to find a schedule template if you do not know the <strong>schedule_template_id</strong>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        feed_type: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(ScheduleTemplateCollectionSchema),
  getScheduleTemplateScheduleTemplateId: oc
    .route({
      method: 'GET',
      path: '/schedule_template/{schedule_template_id}',
      tags: ['schedule'],
      description:
        'This method retrieves the details of the specified template. Specify the template to retrieve using the <strong>schedule_template_id</strong> path parameter. Use the <strong>getScheduleTemplates</strong> method to find a schedule template if you do not know the <strong>schedule_template_id</strong>.',
      successDescription: 'Success',
    })
    .input(v.object({ schedule_template_id: v.string() }))
    .output(ScheduleTemplateResponseSchema),
  getTask: oc
    .route({
      method: 'GET',
      path: '/task',
      tags: ['task'],
      description:
        'This method returns the details and status for an array of tasks based on a specified <strong>feed_type</strong> or <strong>scheduledId</strong>. Specifying both <strong>feed_type</strong> and <strong>scheduledId</strong> results in an error. Since schedules are based on feed types, you can specify a schedule (<strong>schedule_id</strong>) that returns the needed <strong>feed_type</strong>.<br /><br />If specifying the <strong>feed_type</strong>, limit which tasks are returned by specifying filters, such as the creation date range or period of time using <strong>look_back_days</strong>. Also, by specifying the <strong>feed_type</strong>, both on-demand and scheduled reports are returned.<br /><br />If specifying a <strong>scheduledId</strong>, the schedule template (that the schedule ID is based on) determines which tasks are returned (see <strong>schedule_id</strong> for additional information). Each <strong>scheduledId</strong> applies to one <strong>feed_type</strong>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        date_range: v.optional(v.string()),
        feed_type: v.optional(v.string()),
        limit: v.optional(v.string()),
        look_back_days: v.optional(v.string()),
        offset: v.optional(v.string()),
        schedule_id: v.optional(v.string()),
      }),
    )
    .output(TaskCollectionSchema),
  postTask: oc
    .route({
      method: 'POST',
      path: '/task',
      tags: ['task'],
      description:
        'This method creates an upload task or a download task without filter criteria. When using this method, specify the <b> feedType</b> and the feed file <b> schemaVersion</b>. The feed type specified sets the task as a download or an upload task.  <p>For details about the upload and download flows, see <a href="/api-docs/sell/static/orders/generating-and-retrieving-order-reports.html">Working with Order Feeds</a> in the Selling Integration Guide.</p><p> <span class="tablenote"><strong>Note:</strong> The scope depends on the feed type. An error message results when an unsupported scope or feed type is specified.</span></p><p>The following list contains this method\'s authorization scopes and their corresponding feed types:</p><ul><li>https://api.ebay.com/oauth/api_scope/sell.inventory: See <a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#Availabl" target="_blank">LMS FeedTypes</a></li><li>https://api.ebay.com/oauth/api_scope/sell.fulfillment: LMS_ORDER_ACK (specify for upload tasks). Also see <a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#Availabl" target="_blank">LMS FeedTypes</a></li><li>https://api.ebay.com/oauth/api_scope/sell.marketing: None*</li><li>https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly: None*</li></ul><p>* Reserved for future release</p>',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(CreateTaskRequestSchema),
  getTaskTaskId: oc
    .route({
      method: 'GET',
      path: '/task/{task_id}',
      tags: ['task'],
      description:
        'This method retrieves the details and status of the specified task. The input is <strong>task_id</strong>. <br /><br />For details of how this method is used, see <a href="/api-docs/sell/static/orders/generating-and-retrieving-order-reports.html">Working with Order Feeds</a> in the Selling Integration Guide. ',
      successDescription: 'Success',
    })
    .input(v.object({ task_id: v.string() }))
    .output(TaskSchema),
  getTaskTaskIdDownloadInputFile: oc
    .route({
      method: 'GET',
      path: '/task/{task_id}/download_input_file',
      tags: ['task'],
      description:
        'This method downloads the file previously uploaded using <strong>uploadFile</strong>. Specify the task_id from the <strong>uploadFile</strong> call. <p><span class="tablenote"><strong>Note:</strong> With respect to LMS, this method applies to all feed types except <code>LMS_ORDER_REPORT</code> and <code>LMS_ACTIVE_INVENTORY_REPORT</code>. See <a href="/api-docs/sell/static/feed/lms-feeds.html">LMS API Feeds</a> in the Selling Integration Guide.</span></p>',
      successDescription: 'Success',
    })
    .input(v.object({ task_id: v.string() })),
  getTaskTaskIdDownloadResultFile: oc
    .route({
      method: 'GET',
      path: '/task/{task_id}/download_result_file',
      tags: ['task'],
      description:
        'This method retrieves the generated file that is associated with the specified task ID. The response of this call is a compressed or uncompressed CSV, XML, or JSON file, with the applicable file extension (for example: csv.gz). <p>For details about how this method is used, see <a href="/api-docs/sell/static/orders/generating-and-retrieving-order-reports.html">Working with Order Feeds</a> in the Selling Integration Guide. </p><p><span class="tablenote"><strong>Note:</strong> The status of the task to retrieve must be in the COMPLETED or COMPLETED_WITH_ERROR state before this method can retrieve the file. You can use the getTask or getTasks method to retrieve the status of the task.</span></p>',
      successDescription: 'Success',
    })
    .input(v.object({ task_id: v.string() })),
  postTaskTaskIdUploadFile: oc
    .route({
      method: 'POST',
      path: '/task/{task_id}/upload_file',
      tags: ['task'],
      description:
        'This method associates the specified file with the specified task ID and uploads the input file. After the file has been uploaded, the processing of the file begins. <br /><br />Reports often take time to generate and it\'s common for this method to return an HTTP status of 202, which indicates the report is being generated. Use the <b> getTask</b> with the task ID or <b> getTasks</b> to determine the status of a report. <br /><br />The status flow is <code>QUEUED</code> &gt; <code>IN_PROCESS</code> &gt; <code>COMPLETED</code> or <code>COMPLETED_WITH_ERROR</code>. When the status is <code>COMPLETED</code> or <code>COMPLETED_WITH_ERROR</code>, this indicates the file has been processed and the order report can be downloaded. If there are errors, they will be indicated in the report file. <br /><br />For details of how this method is used in the upload flow, see <a href="/api-docs/sell/static/orders/generating-and-retrieving-order-reports.html">Working with Order Feeds</a> in the Selling Integration Guide. <p><span class="tablenote"><strong>Note:</strong> This method applies to all Seller Hub feed types and LMS feed types except <code>LMS_ORDER_REPORT</code> and <code>LMS_ACTIVE_INVENTORY_REPORT</code>. See <a href="/api-docs/sell/static/feed/lms-feeds-quick-reference.html#Availabl" target="_blank">LMS feed types</a> and <a href="/api-docs/sell/static/feed/fx-feeds-quick-reference.html#availabl" target="_blank">Seller Hub feed types</a>.</span></p><p> <span class="tablenote"><b>Note:</b> You must use a <strong>Content-Type</strong> header with its value set to "<strong>multipart/form-data</strong>". See <a href="/api-docs/sell/feed/resources/task/methods/uploadFile#h2-samples">Samples</a> for information.</span></p>',
      successDescription: 'Success',
    })
    .input(v.object({ task_id: v.string() }))
    .output(v.object({})),
}
