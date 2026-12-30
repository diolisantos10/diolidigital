---
titulo: "Marketing API — /campaign/create/ (objetivo, orçamento, tipo de compra)"
url: https://business-api.tiktok.com/portal/docs?id=1739318962329602
capturado_em: 2026-12-30
hash: 83adc65860245569
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Starting January 1, 2027, /campaign/create/ , /campaign/copy/task/create/, /adgroup/create/, /ad/create/, and /ad/aco/create/ will no longer support creating or copying non-Search Legacy Manual Flow campaigns, or creating ad groups or ads under them, for Sales, App Promotion, and Lead Generation objectives. Please migrate affected workflows to the Upgraded Smart+ APIs as soon as possible.
TikTok Social MCP connects AI agents to TikTok’s organic capabilities, helping brands streamline community management and turn social insights into better content decisions. Try out！
About the Guide
Overview
Versioning
Timelines
V1.3 updates
Migrate to v1.3
Migrate Campaign Management APIs
What's New
Breaking changes and deprecation timeline
Get Started
Concepts
Account structure
Step-by-step workflow
Create a TikTok for Business account
Register as a developer
Create a developer app
Authorization
TikTok account holder redirect URL configuration
Authentication
Rate limits
App permissions
(Deprecated) Sandbox accounts
Postman collection
Estimated integration time
Need support
TikTok for Business MCP Server
How to connect a ready-made agent to TikTok for Business MCP Server
How to connect Claude to TikTok for Business MCP Server
Unavailable tools in the TikTok for Business MCP Server on Claude Connector Directory
How to connect ChatGPT to TikTok for Business MCP Server
How to connect Cursor to TikTok for Business MCP Server
How to connect a custom agent to TikTok for Business MCP Server
Authenticate TikTok for Business MCP Server requests with an API access token in a custom agent
Optimize tool usage in a custom agent
Available tools in TikTok for Business MCP Server
Test creatives using the creative testing agent
TikTok for Business MCP Server changelog
Academy & Webinar
TikTok Social MCP Server
How to connect a ready-made agent to TikTok Social MCP Server as an advertiser
How to connect a custom agent to TikTok Social MCP Server as a developer
Authenticate TikTok Social MCP Server requests with an API access token in a custom agent
Available tools in TikTok Social MCP Server
Skill and MCP management
Get started with Skill management
Upload and publish Skills
Manage published Skills
Troubleshoot Skill issues
Get started with MCP server management
Register MCP servers
Manage published MCP servers
Troubleshoot MCP server issues
FAQs
Use Cases
Audience integration
Campaign creation
Create Traffic ads
Optimize Destination Visit in Traffic ads
Create Community Interaction ads
Create App Pre-Registration ads
Create Lead Generation ads
Create a Lead Generation ad with optimization location as Instant Form
Create a Lead Generation ad with optimization location as Website
Create Automotive Ads for Inventory
Create Automotive Ads for Models
Create a Lead Generation ad with optimization location as TikTok direct messages
Create a Lead Generation ad with optimization location as instant messaging apps
Create a Lead Generation ad with optimization location as phone call
Create Website Conversions ads
Create Shopping Ads
Migrate to GMV Max Campaigns
Create Video Shopping Ads
Create Catalog Ads
Configure destination and deeplink settings for website-promoting Video Shopping Ads
Optimize Landing page view in Video Shopping Ads
Optimize Destination visit in Video Shopping Ads
(To-be-deprecated) Create Video Shopping Ads with products from TikTok Commerce
Create Video Shopping Ads with products from Showcase
Create Live Shopping Ads
(To-be-deprecated) Create Product Shopping Ads
Migrate to Video Shopping Ads
(To be deprecated)Create Catalog Listing Ads
Set up Reach & Frequency campaigns
Create GMV Max Campaigns
Create Product GMV Max Campaigns
Create LIVE GMV Max Campaigns
(To be deprecated) Create a Legacy Smart+ Campaign
(To be deprecated) Create Legacy Smart+ Lead Generation Campaigns
(To be deprecated) Create Legacy Smart+ Web Campaigns
(To be deprecated) Create Legacy Smart+ App Campaigns
Create an Upgraded Smart+ Campaign
Create Upgraded Smart+ App Campaigns
Create an Upgraded Smart+ non-DC App Campaign
Create an Upgraded Smart+ DC App Campaign
Create Upgraded Smart+ App O2O Catalog Ads
Create Upgraded Smart+ non-DC App O2O Catalog Ads
Create Upgraded Smart+ DC App O2O Catalog Ads
Create Upgraded Smart+ App Travel Catalog Ads
Create Upgraded Smart+ TikTok Growth Max campaigns
Create an Upgraded Smart+ TikTok Growth Max: Mini Games campaign
Create an Upgraded Smart+ TikTok Growth Max: Mini Dramas campaign
Create an Upgraded Smart+ TikTok Growth Max: Drama Series campaign
Create Upgraded Smart+ Web Campaigns
Create a regular Upgraded Smart+ Web Campaign
Create Upgraded Smart+ E-commerce Catalog Ads for Web
Create Upgraded Smart+ Travel Ads
Create Upgraded Smart+ Streaming Ads
Create Upgraded Smart+ Mini Series Catalog Ads
Create Upgraded Smart+ Web Generic Catalog Ads
Create Upgraded Smart+ Lead Generation Campaigns
Create an Upgraded Smart+ Lead Generation Campaign with Location as Instant Form
Create an Upgraded Smart+ Lead Generation Campaign with Location as Website
Create an Upgraded Smart+ Lead Generation Campaign with optimization location as TikTok direct messages
Create an Upgraded Smart+ Lead Generation Campaign with optimization location as instant messaging apps
Create an Upgraded Smart+ Lead Generation Campaign with optimization location as phone call
Create an Upgraded Smart+ Lead Generation Campaign with multiple location selection
Create Upgraded Smart+ Automotive Ads
Create Upgraded Smart+ Automotive Ads for Inventory
Create Upgraded Smart+ Automotive Ads for Models
Create Upgraded Smart+ Lead Generic Catalog Ads
Create Upgraded Smart+ Catalog Ads for App
Create Upgraded Smart+ Ads with Website and App Optimization
Create Upgraded Smart+ Catalog Ads with Website and App Optimization
Create Upgraded Smart+ Non-Catalog Ads with Website and App Optimization
Create Upgraded Smart+ Search Ads Campaigns
Create an Upgraded Smart+ App Promotion Search Ads Campaign
Create an Upgraded Smart+ non-DC App Search Ads Campaign
Create an Upgraded Smart+ DC App Search Ads Campaign
Create an Upgraded Smart+ Lead Generation Search Ads Campaign
Create an Upgraded Smart+ Lead Generation Search Ads Campaign with optimization location as Instant Form
Create an Upgraded Smart+ Lead Generation Search Ads Campaign with optimization location as Website
Create an Upgraded Smart+ Lead Generation Search Ads Campaign with optimization location as TikTok direct messages
Create an Upgraded Smart+ Lead Generation Search Ads Campaign with optimization location as instant messaging apps
Create an Upgraded Smart+ Lead Generation Search Ads Campaign with optimization location as phone call
Create Upgraded Smart+ Automotive Search Ads
Create Upgraded Smart+ Automotive Search Ads for Inventory
Create Upgraded Smart+ Automotive Search Ads for Models
Create an Upgraded Smart+ Sales Search Ads Campaign
Create an Upgraded Smart+ Search Ads Campaign for Web
Create an Upgraded Smart+ Non-Catalog Search Ads Campaign for Web
Create an Upgraded Smart+ E-commerce Search Ads Campaign for Web
Create an Upgraded Smart+ Travel Search Ads Campaign for Web
Create an Upgraded Smart+ Streaming Search Ads Campaign for Web
Create an Upgraded Smart+ Catalog Search Ads Campaign for App
Create an Upgraded Smart+ E-commerce Search Ads Campaign for App
Create an Upgraded Smart+ Travel Search Ads Campaign for App
Create an Upgraded Smart+ Streaming Search Ads Campaign for App
Create an Upgraded Smart+ Search Ads Campaign for Website and App
Create an Upgraded Smart+ Non-Catalog Search Ads Campaign for Website and App
Create an Upgraded Smart+ Catalog Search Ads Campaign for Website and App
Create Upgraded Smart+ TikTok Ad Network-only Carousel Ads
Create Search Ads
Create Manual Search Ads Campaigns
Create ads with Website and App Optimization
Create Manual Catalog Ads with Website and App Optimization
Create Manual Non-Catalog Ads with Website and App Optimization
Create Smart+ Catalog Ads with Website and App Optimization
Create single image ads
Create Carousel Ads
Create Spark Ads
Migrate to Spark Ads
Create Advanced Dedicated Campaigns
(Deprecated) Create Collection ads
(Deprecated) Create Dynamic Showcase Ads
(Deprecated) Create Dynamic Showcase Ads
Lead generation
Obtain leads as advertisers
Export leads and postback CRM events
Reporting
Webhook subscription
Subscribe to TikTok account Webhook events via Webhooks API
Subscribe to mentions via Webhooks API
Subscribe to Business Messaging Webhook events via Webhooks API
Subscribe to ad account Webhook events via Subscription API
Media Mix Modeling data request
Marketing API
Overview
Get started
Authorization
FAQs
Authentication
FAQs
Business Center
Overview
Guides
BC creation
Members and partners
Assets
Assets
Organization Account
Verify your Business Center account or ad account on TikTok
Asset Groups
Finance
Manage the balance allocation of Business Centers
Manage Payment Portfolios
Reporting
FAQs
API reference
Creatives
Overview
Guides
Creative assets
Upload videos, images and music
Upload playables
Instant pages
Call-to-action texts
Interactive Add-ons
Cards
Stickers
Premium Add-ons
End cards
Use end cards in TikTok Ad Network ads
Include disclaimers in ads
Creative tools
Instant Page Editor SDK
Ads preview
(Deprecated) Dynamic Scene
CTA recommendations
Smart Fix
(Deprecated) Smart Video Soundtrack, Smart Video, and Quick Optimization
Creative Fatigue Detection
Obtain pre-review results for your creatives
Creative reports
Creative basic reports
Video Insights reports
Creative insights
API reference
Catalog Management
Overview
Guides
Mapping between Catalog Management features in Catalog Manager and API configurations
Create catalogs and add products
Upload products to different catalog types via JSON schema
Product image requirements
Product set operators and fields
Create a generic catalog
Generic catalog CSV feed parameters
Create an online-to-offline catalog
O2O catalog CSV feed parameters
Create a multi-country catalog
E-commerce catalog CSV country feed parameters
Hotel catalog CSV country feed parameters
Flight catalog CSV country feed parameters
Destination catalog CSV country feed parameters
Troubleshoot catalogs with diagnostics
Mapping between Catalog Diagnostics features in Catalog Manager and API configurations
Obtain Catalog Product Insights
Mapping between Catalog Product Insights features in Catalog Manager and API configurations
Upload catalog videos to associate with catalog products
(Deprecated) Create catalog videos using custom templates
(Deprecated) Create a video package
(Deprecated) Layer naming guidelines
Manage catalogs in a Business Center
Use catalogs when creating Shopping Ads
API reference
TikTok Store
Overview
Guides
API reference
Campaign Management
Overview
Ads structure
Guides
Mapping between campaign features in TikTok Ads Manager and API configurations
Campaign
Upgraded Smart+ Campaign
Retrieve data for Upgrade Smart+, Smart+, and Manual Campaigns
FAQs
Compatibility changes for Upgraded Smart+ Campaigns
Copy an Upgraded Smart+ Campaign
Advertising objective
App promotion
Website conversions
Sales
Upgrade from Product Sales or Website Conversions to the Sales objective
Reach & Frequency
About Reach & Frequency
Create a Reach & Frequency campaign
Manage a Reach & Frequency campaign
API reference
TopView
Dedicated Campaign
Dedicated Campaign quota limits
Super Split Test
Use split tests
Budget
Campaign Budget Optimization
Budget verification ratio and value range for each currency
Promote campaign
Realtime API
Customer Lifecycle Strategy
Create a Manual Campaign
Copy a Manual Campaign
(To be deprecated) Legacy Smart+ Campaign
Ad group
Create an ad group
Placements
Automatic Search Placement
Targeting
Audience targeting
Smart Targeting
Enable Smart Targeting for your ad groups
Contextual targeting
Brand safety
Conversion events
Bidding
Value-Based Optimization
Enable Value-Based Optimization in Manual Campaigns
Enable Value-Based Optimization in Smart+ Campaigns
Bidding limits
Attribution window and event count
Supported secondary statuses for a primary status
Estimated Delivery Results
Get recommended budgets
Get recommended bids
Ad
Create an ad
Smart Creative
(Deprecated) Automated Creative Optimization
(Deprecated) Create ACO ads
Identities
Deeplink
Custom Product Pages
AIGC self-disclosure toggle
Automatic Enhancements
FAQs
API reference
Audience Management
Overview
Guides
Audience types
About Streaming API
Guidelines for identifier normalization
Create an audience
Create a Custom Audience
Create a Customer File Audience
Create an audience by rule
Create a Lookalike Audience
Create a Saved Audience
Manage audiences
FAQs
API reference
Reporting
Overview
Guides
Synchronous and asynchronous reports
Run a synchronous report
Run an asynchronous report
Report types
Basic reports
Supported dimensions
Supported metrics for a dimension in basic reports
180-day attribution window metrics together with the dimension minis_id
Supported metrics
Supported filters
Audience reports
Supported dimensions
Supported metrics for a dimension in audience reports
Supported metrics
Supported filters
Playable ad reports
Supported dimensions
Supported metrics for a dimension in playable ad reports
Supported metrics
Supported filters
DSA reports
Supported dimensions
Supported metrics
Supported filters
(Deprecated) Reservation ad reports
(Deprecated) Supported dimensions
(Deprecated) Supported metrics for a dimension in reservation ad reports
(Deprecated) Supported metrics
(Deprecated) Supported filters
Business Center reports
Supported dimensions
Supported metrics for a dimension in Business Center reports
Supported metrics
Supported filters
(To-be-deprecated) GMV max ads reports
(To-be-deprecated) Supported dimensions
(To-be-deprecated) Supported metrics
Best practices to reduce timeouts in synchronous reports
Data latency for reports
Reporting performance improvements
FAQs
Reporting Subscription API
API reference
Ad Measurement
Overview
Guides
Events API 2.0
Events API for Web
Setup guide for Web
Send TikTok Click ID (ttclid)
Send TikTok Cookie (_ttp)
Set up External ID
Event Deduplication
Verify Events API setup
Work with Payload Helper for Web
FAQs
Events API for Offline
Setup guide for Offline
Verify Offline Events API setup
FAQs
Events API for App
Setup guide for App
Verify Events API setup
Work with Paylopad Helper for App
Events API for CRM
Setup guide for CRM
Verify Events API setup
FAQs
Authentication
Parameters
Responses and errors
Supported events
Limited data use
Payload Helper
Payload Converter
Send Custom Attribution data to TikTok via Events API 2.0
Events API 1.0
Events API : App
Events API : Web
Get started
Report web events and parameters
Set up Advanced Matching
Set up TikTok Click ID and Cookies
Set up External ID
Verify Events setup
Event deduplication
FAQs
Events API: Offline
Get Started
FAQs
Report Offline Events and Parameters
Limited Data Use
Events API Gateway
Self-Host setup guide
Tenants
User management
Settings
Pixel integration with Gateway
Uninstall the Events API Gateway
Changelog
TikTok App Events SDK
Release history
Getting started
Android installation
iOS installation
Unity installation
React Native installation
Upgrading the SDK
Combined TikTok App Events and Pangle SDK
Configuring app event reporting in existing Pangle SDK integrations
Additional features
Advanced Predictive Measurement
Deeplinks and deferred deeplinks
Enhance data postback
In-app ad revenue reporting
SKAdNetwork reporting and schema mapping
Compliance best practices
Limited Data Use
Age Gating
Resources for data sharing after user consent
Reference
Standard event constants and classes
Mobile apps
Supported app events
Pixel
Supported Pixel events
Advanced Matching
Install Pixel using code
Pixel Cookie consent mode
Work with Single Page Applications
Work with CSP
Debug mode
Limited Data Use
Google Tag Manager (GTM) Integration
TikTok Pixel only setup
Events API and Pixel setup
GTM container changes
Set up events with data layer
Set up events manually
Verify GTM setup
API reference
Organic API
Overview
Accounts API
Overview
Guides
Get started
Authorization
FAQs
Authentication
Rate limits
Manage URL properties
Manage comments on owned TikTok videos
Manage TikTok post ad authorization
Accounts Insights data latency
Webhooks
Webhook event types
Post publishing events
Comment update event
Webhook verification
FAQs
API reference
Mentions API
Overview
Guides
Get started
Authorization
Authentication
Rate limits for Mentions API
FAQs
Appendix
API reference
TikTok One API
Overview
Guides
Get started for TTO API
Obtain authorization and authentication from a TTO Creator Marketplace account
Get authorization from Creators
Get Creator insights
TTO Creator Marketplace Content Linking
Create and manage a TTO Creator Marketplace campaign
Get Sparks Ads authorization
Rate limits for TTO API
API reference
Discovery API
Overview
Rate limits for Discovery API
API Reference
Spark Ads Recommendation API
Overview
Rate limits for Spark Ads Recommendation API
API reference
Business Messaging API
Overview
Guides
Get started
Access to Business Messaging API
Data security and privacy review
US data security review
Authorization
Authentication
Manage direct messages for a TikTok account
Messaging limits for Business Messaging API
Manage automatic messages for a TikTok account
Manage the welcome message for a TikTok account
Manage the suggested questions for a TikTok account
Manage the chat prompts for a TikTok account
Manage the new follower message for a TikTok account
Unlock conversations
Return codes
API Reference
API Reference
Accounts
Access token inspector
Get the authorized TikTok account permission scopes via access token
Insights
Get profile data of a TikTok account
Get post data of a TikTok account
Get benchmarks for a business category
Get the post privacy settings of a TikTok account
Comments
Get comments on an owned video
Get all replies to a comment
Create a new comment on an owned video
Upload a comment image
Reply to an existing comment on an owned video
Like/unlike an existing comment on an owned video
Hide/unhide an existing comment on an owned video
Delete an existing comment on an owned video
Posts
Publish a public video post to an owned account
Publish a photo post to an owned account
Get the publishing status of a TikTok post
Get recommended hashtags for TikTok accounts
Get the location tags for a TikTok account
Ad authorization
Enable or disable the ad authorization setting for a TikTok post
Extend the authorization validity period of a TikTok post
Get the authorization status of a TikTok post
Delete the authorization code of a TikTok post
URL properties
Add a URL property to an ad account
Check the URL property verification result
Delete the verified ownership of a URL property
Get the list of added URL properties under an ad account
Webhooks
Create or update a TikTok account Webhook configuration
Get TikTok account Webhook configurations
Delete a TikTok account Webhook configuration
Ads
Get ads
Create Manual Ads
Update ads
Update the statuses of ads
Ad Accounts
Get authorized ad accounts
Get ad account details
Ad Comments
Get comments
Get related comments
Update the statuses of comments
Reply to a comment
Delete a comment
Create a comment export task
Get the status of a comment export task
Download exported comments
Ad Comments - Blocked Words
Create blocked words
Update a blocked word
Check the statuses of words
Get blocked words
Delete blocked words
Create an export task (blocked words)
Check the status of an export task (blocked words)
Download exported data
Ad Diagnosis
Get diagnoses for ad groups
Ad Groups
Get ad groups
Get the dynamic quota on active ad groups
Estimate audience size
Create a Manual Ad Group
Update an ad group
Update the statuses of ad groups
Update the budgets of ad groups
Ad Review
Get review info of ad groups
Get review info of ads
Appeal a rejection
Audience
Customer File
Upload an audience file
Create an audience by file
Audience segment
Create/Delete an audience segment
Add/Delete audience segment mappings
Update an audience
Get all audiences
Get audience details
Create an audience by rule
Create a lookalike audience
Refresh a lookalike audience
Delete audiences
Share audiences
Cancel the sharing of an audience
Get the sharing log of an audience
Apply audiences to ad groups
Get the application log of audiences
Saved Audience
Create a Saved Audience
Get details of Saved Audiences
Delete Saved Audiences
Audience Insights
Get details of potential audiences
Get details of audience overlap
Authentication
Obtain a long-term access token
Revoke a long-term access token
Obtain a short-term access token
Renew a short-term access token
Revoke a short-term access token
Automated Rules
Create rules
Get rules by ID
Get rules by filters
Get rule results
Get result details
Update rules
Update the statuses of rules
Bind/Unbind rules
BC Management
Get Business Centers
Get the activity log of a Business Center
BC Payments
Process a payment
Get the balance and budget of ad accounts
Get the balance of a BC
Get the transaction records of a BC or ad accounts
Get the transaction records of ad accounts
Get the transaction records of a BC
Get the budget change history of an ad account
Get the cost records of a BC and ad accounts
BC Payment Portfolios
Get Payment Portfolios
Create a Payment Portfolio
Link ad accounts to a Payment Portfolio
Allocate the credit line to Payment Portfolios
Get ad accounts linked to a Payment Portfolio
Get authorized users for a Payment Portfolio
BC Assets
Get industries for ad account creation
Create an ad account
Update an ad account
Disable an ad account
Upload a business certificate
Get qualifications within a Business Center
Check the UnionPay verification requirement for a business license
Submit UnionPay verification for a business license
Request access to an ad account from a Business Center
Create an Organization Account in a Business Center
Get assets
Get assets as admin
Assign an asset
Unassign an asset
Request to link a TikTok account to a Business Center
Unlink a TikTok account from a Business Center
Obtain a TikTok account ad delivery authorization URL
Link a TikTok account to an ad account in Business Center
Unlink a TikTok account from an ad account in Business Center
Get ad accounts linked to a TikTok account in Business Center
Manage a pixel
Transfer a pixel from advertiser to BC
Link a pixel to ad accounts / Unlink
Get ad accounts linked to a pixel
Get partners by an asset
Get members by an asset
Delete assets from a BC
Get binding info of an asset
BC Asset Groups
Create an Asset Group
Update an Asset Group
Get all Asset Groups
Get the details of an Asset Group
Delete Asset Groups
BC Billing Groups
Create a Billing Group
Update a Billing Group
Get Billing Groups
Get the advertiser list of a Billing Group
BC Partners
Get the partners of a BC
Add a partner to a BC
Delete a partner from a BC
Cancel the sharing of assets
Get the assets of a partner
BC Members
Get the members of a BC
Invite members to a BC
Update info of a BC member
Delete a member from a BC or revoke a member invitation
BC Invoices
Get the invoices of a BC
Get the unpaid amount of a BC
Download the invoices of a BC
Download synchronously
Download asynchronously
Create an asynchronous download task
Get asynchronous download tasks
Get asynchronous download task list
BC Reporting
Get currencies and registration areas for ad accounts
Brand Safety
Get the Brand Safety Hub settings of an ad account
Set or update the Brand Safety Hub settings of an ad account
Business Messaging
Direct messages
Send a message to a conversation
Get a list of conversations
Get a list of messages
Upload an image
Download an image or a video from a message
Check the capability of a TikTok account
Enable or disable Comment-to-Message for a TikTok account
Get the Comment-to-Message setting of a TikTok account
Webhooks
Create a Business Messaging Webhook configuration
Get a Business Messaging Webhook configuration
Delete a Business Messaging Webhook configuration
Automatic messages
Create an automatic message for a TikTok account
Update the automatic message for a TikTok account
Turn on or turn off an automatic message for a TikTok account
Get the automatic messages for a TikTok account
Delete the automatic message for a TikTok account
Sort the automatic message for a TikTok account
Campaign
Get campaigns
Create a Manual Campaign
Update a campaign
Update the operation statuses of campaigns
Get the quota for a SKAN Dedicated Campaign per ad network
Create an asynchronous copy task for a Manual Campaign
Get the results of an asynchronous copy task for a Manual Campaign
(Deprecated) Get the quota for an iOS 14 Dedicated Campaign
Catalog Management
Create a catalog
Update the name of a catalog
Delete a catalog
Get catalogs
Get the lexicon list for a catalog
Migrate a catalog to a BC
Get available regions
Get locations and currencies
Get the overview of a catalog
Catalog Event Sources
Bind an event source to a catalog
Unbind an event source from a catalog
Get event source binding info of a catalog
Catalog Feeds
Create a feed
Get feeds
Update a feed
Delete a feed
Get the log of a feed
Update the schedule status of a feed
Catalog Products
Upload products via a file URL
Upload products via a JSON schema
Update products
Remove products
Get products
Get the product handling log
Catalog Product Sets
Get product sets
Get products in a product set
Create a product set by conditions
Create a product set by file
Update a product set
Delete product sets
Catalog Videos
Upload catalog videos via a file URL
Get the catalog video handling log
Get the uploaded catalog videos within a catalog
Delete uploaded catalog videos
Catalog Video Templates
Get video packages
(Deprecated) Create a video package
(Deprecated) Update the name of a video package
(Deprecated) Delete a video package
(Deprecated) Upload a video template
(Deprecated) Preview video templates
Catalog Diagnostics
Get synchronous catalog product diagnostic information
Create an asynchronous download task for catalog product diagnostic information
Download asynchronous catalog product diagnostic information
Get catalog event source diagnostic information
Get catalog event trends and match rate
Catalog Insights
Get filters for catalog product insights
Get trending catalog products
Get trending catalog product categories
Change Log
Create a change log download task
Check the status of a download task
Get the downloaded file
Creative Pre-review
Create a creative pre-review task
Get the result of a creative pre-review task
Creative Portfolios and end cards
Create a portfolio or an end card
Get a portfolio or an end card by ID
Get portfolios or end cards within an ad account
Delete portfolios or end cards
Upload an HTML end card file
Get the statuses of HTML end card files
Creative Reports
Creative basic reports
Supported metrics in creative basic reports
Video Insights reports
Supported metrics in Video Insights reports
Creative Insights
Get ad benchmarks
Get in-second performance
Creative Tools
(Deprecated) Callback request details
(To-be-deprecated) Edit an image
Preview an ad or a creative
(Deprecated) Create a Smart Video Soundtrack task
(Deprecated) Create a Quick Optimization task
(Deprecated) Create a Smart Video task
Share creative assets
Delete creative assets
Get Smart Text recommendations
Get recommended CTAs
Create a Smart Fix task
Get the results of a Smart Fix task
Get Creative Fatigue Detection results
Custom Conversions
Get Custom Conversions associated with an event source
Get the details of a Custom Conversion
Create a Custom Conversion
Update a Custom Conversion
Delete a Custom Conversion
Discovery
Get popular hashtags
Get details of a popular hashtag
Get trending videos related to hashtags
Get popular tracks from the Commercial Music Library
Get trending videos related to tracks
Get trending search keywords
Get recommended search keywords
(Deprecated) Dynamic Scene
(Deprecated) Submit materials
(Deprecated) Create an async task
(Deprecated) Get the results of an async task
(Deprecated) Get all videos
(Deprecated) Run a report
Events 2.0
Report App, Web, Offline, or CRM Events
Events 1.0
App Events
Report an App Event
Report App Events in bulk
Get info of an app
Create an app
Update an app
Get the app list
Get App Conversion Events
Get App Retargeting Events
Pixel Events
Report a Web Event
Report Web Events in bulk
Get pixels
Create a pixel
Update a pixel
Create Pixel Events
Update a Pixel Event
Delete a Pixel Event
Get Instant Page events
Get Pixel Event statistics
Offline Events
Create an Offline Event set
Update an Offline Event set
Delete an Offline Event set
Get Offline Event sets
Report an Offline Event
Report Offline Events in bulk
CRM Events
Get CRM Event Sets
Create a CRM Event Set
CTM Events
Get the message event sets for ad creation
Files
Upload a file
Start a file chunk upload task
Transfer a file chunk
Finish a chunk upload task
Check the names of files
GMV Max
Get GMV Max Campaigns
Get the details of a GMV Max Campaign
Create a GMV Max Campaign
Update a GMV Max Campaign
Update the status of a GMV Max Campaign
Get the recommended GMV Max ROI target and budget
Create a max delivery or creative boost session
Update a max delivery or creative boost session
Get max delivery or creative boost sessions within a campaign
Get details of max delivery or creative boost sessions
Delete a max delivery or creative boost session
Remove or add back creatives in a GMV Max Campaign
Get TikTok Shops for GMV Max Campaigns
Check the availability of a TikTok Shop for Product GMV Max Campaigns
Get identities for GMV Max Campaigns
Check the occupancy of identities or products in Shopping Ads
Get posts for a Product GMV Max Campaign
(To be deprecated) Get details of videos in customized posts
Create shop-level customized TikTok posts
Get customized TikTok posts
Delete customized TikTok posts
Get product linkage details of videos in customized posts
Get the TikTok Shop exclusive authorization status of an ad account
Grant an ad account exclusive authorization for a TikTok Shop
Run a GMV Max Campaign report
Metrics in GMV Max Campaign reports
Identity
Create an identity
Delete an identity
Get the identity list
Get info about an identity
Get posts under an identity
Get live videos under an identity
Get music authorization info of a video
Get info about TikTok posts
Images
Upload an image
Update the name of an image
Get info about images
Search for images
Leads
Create a test lead
Get a test lead
Delete a test lead
Create a lead download task
Download leads
Get form libraries
Migrate leads to a BC
Get the fields of an Instant Form
Get fields of an Instant Form or direct message leads
Get an Instant Form lead or a direct message lead
Media Mix Modeling
Create an MMM data request
Check the status of an MMM data request
Obtain the download URL for MMM data
Get the MMM data request history
MCP Authorization
Get authorization server metadata
Discover authorization servers
Register a client application for TikTok for Business MCP server
Request user authorization for TikTok for Business MCP server
Exchange a TikTok for Business MCP authorization code for tokens
Refresh a TikTok for Business MCP access token
Revoke a TikTok for Business MCP token
Register a client application for TikTok Social MCP server
Request user authorization for TikTok Social MCP server
Exchange a TikTok Social MCP authorization code for tokens
Refresh a TikTok Social MCP access token
Revoke a TikTok Social MCP token
Use MCP tools
HTTP Status Codes for MCP Authorization API
Mentions
Get top 1000 mentioned posts
Get the details of a mentioned post from mentions webhook
Get frequent keywords used in top 1000 mentioned posts
Get frequent hashtags used in top 1000 mentioned posts
Get mention content for top 1000 brand hashtag posts
Get valid brand mention hashtags for a TikTok account
Enable brand hashtags for a TikTok account
Get enabled hashtags for a TikTok account
Delete an enabled brand hashtag for a TikTok account
Get top 1000 comment mentions on posts
Get the details of a comment mention from webhooks
Reply to a mention in comments
Create a Mentions Webhook configuration
Get a Mentions Webhook configuration
Delete a Mentions Webhook configuration
Music
Upload a piece of music
Get the music list
Negative Keywords
Get negative keywords
Create negative keywords
Update a negative keyword
Delete negative keywords
Download negative keywords
Page
Get the Page ID
Create a TIP Editor SDK access token
Validate a TIP Editor SDK access token
Renew a TIP Editor SDK access token
Playable Ads
Upload a playable asset
Check the status of a playable asset
Save a playable asset
Get playable assets
Delete a playable asset
Reach & Frequency
Get inventory estimates
Create an R&F ad group
Update an R&F ad group
Cancel the R&F ad order
Get estimated info of R&F ad groups
Query contracts
Get R&F time zones
Reporting
Run a synchronous report
Create an asynchronous report task
Get the status of an async report task
Download the output of an async report task
Cancel an asynchronous report task
Showcase
Get identities with Showcase permission under an ad account
Get the available regions for a Showcase via identity
Get the available products in a Showcase
Smart Creative
Get Smart Creative materials
Create Smart Creative ads
Update Smart Creative materials
Update the statuses of Smart Creative materials
(To be deprecated) Legacy Smart+
(To be deprecated) Get the dynamic quota on Legacy Smart+ Campaigns
(To be deprecated) Create a Legacy Smart+ Campaign
(To be deprecated) Update a Legacy Smart+ Campaign
(To be deprecated) Get Legacy Smart+ Campaigns
(To be deprecated) Disable or enable creatives in a Legacy Smart+ Campaign
(To be deprecated) Run a Legacy Smart+ Campaign report
(To be deprecated) Metrics in Legacy Smart+ Campaign reports
Upgraded Smart+
Campaigns
Get Upgraded Smart+ Campaigns
Create an Upgraded Smart+ Campaign
Update an Upgraded Smart+ Campaign
Update the operation statuses of Upgraded Smart+ Campaigns
Create an asynchronous copy task for an Upgraded Smart+ Campaign
Get the results of an asynchronous copy task for an Upgraded Smart+ Campaign
Get the dynamic quota on Upgraded Smart+ Campaigns
Ad groups
Get Upgraded Smart+ Ad Groups
Create an Upgraded Smart+ Ad Group
Update an Upgraded Smart+ Ad Group
Update the operation statuses of Upgraded Smart+ Ad Groups
Update the budgets of Upgraded Smart+ Ad Groups
Ads
Get Upgraded Smart+ Ads
Create an Upgraded Smart+ Ad
Update an Upgraded Smart+ Ad
Update the operation statuses of Upgraded Smart+ Ads
Disable or enable creatives in an Upgraded Smart+ Ad
Get recommended creatives for an Upgraded Smart+ Ad Group
Get creatives in an Upgraded Smart+ Ad
Preview Upgraded Smart+ Ads
Ad Review
Get the review info of Upgraded Smart+ Ads
Get the review info of Upgraded Smart+ Ad creatives
Appeal rejection of an Upgraded Smart+ Ad
Reporting
Run an Upgraded Smart+ Creative Overview Report
Supported dimensions for Upgraded Smart+ Creative Overview Reports
Supported ad-level metrics for Upgraded Smart+ Creative Reports
Run an Upgraded Smart+ Creative Breakdown Report
Supported dimensions for Upgraded Smart+ Creative Breakdown Reports
Spark Ads Recommendation
Get Spark Ads video recommendations for a TikTok account
Get Spark Ads video recommendations for a TTO account
Create a campaign, an ad group, and a Spark Ad in one step
Default settings for All-in-One Spark Ads
Spark Ads Using Authorized Posts
Get info about a Spark Ad post
Apply an authorization code
Get Spark Ad posts
Unbind a Spark Ad post
Super Split Test
Create a split test
Update the time of a split test
End a split test
Get the results of a split test
Run the winning ad group
Subscription
Create a subscription
Get subscription details of a developer app
Cancel a subscription
Terms
Get Terms
Sign Terms
Check the status of Terms
TikTok Ad Network
Get the TikTok Ad Network block list
Update the TikTok Ad Network block list
Get the TikTok Ad Network audience packages
TikTok One
Get, renew or revoke a Creator access token
Obtain the authorized Creator permissions
Get authorized TTO Creator Marketplace accounts
Check TTO Creator Status
Get the details of a TTO Creator Marketplace account
Get TTO Public Account Insights
Get TTO Public Media Insights
Get Authorized TTO Creator Insights
Get Authorized TTO Media Insights
Get TTO creator ranking or search labels
Get top TTO creator rankings
Discover TTO creators
Create a Brand Profile for your TTO account
Get the Brand Profiles for your TTO account
Create or update a TTO Creator Marketplace campaign
Update a TTO Creator Marketplace campaign
Get TTO Creator Marketplace campaigns
Send or revoke a TTO video linking request
Get TTO video linking requests as a brand
Report on TTO Creator Marketplace videos
Apply for Spark Ads authorization
Get the authorization status
Create a webpage anchor
Get webpage anchors
Delete a draft anchor
Join a TTO Creator Marketplace campaign as a creator
Link a video to a TTO Creator Marketplace campaign as a creator
Get TTO video linking requests as a creator
Approve or reject a TTO video linking request as a creator
TikTok Store
Get available stores under an ad account
Get products within a TikTok Shop
Tools
Search for location targeting tags
Obtain details about location targeting tags by ID
Get available locations by different settings
Get available locations by advertiser ID
Get languages
Search for or list targeting categories and hashtags for interests and behaviors
Get general interest categories
Get additional interest categories
Search for additional interest categories
Get additional interest categories by ID
Get action categories
Search for targeting hashtags
Get targeting hashtags by ID
Get recommended interest and action categories
Get recommended search keywords
Get Search Ads Campaign Health diagnoses
Discover new keywords
Get OS versions
Get device models
Get carriers
Get internet service providers
Get available contextual tags
Get details of contextual tags
Get available content exclusion categories
Get details of content exclusion categories
(To-be-deprecated) Get recommended budgets
(To-be-deprecated) Get recommended bids
Get a suggested bid
Check Value-Based Optimization eligibility
Get the authorization status of a Brand Safety partner
(Deprecated) Get available post-bid third-party measurement partners
Get the verification results of a URL
Get region calling codes and region codes for phone numbers
Get time zones
Get a TikTok in-app link
Get the campaign labels of an ad account
Get the TikTok Minis within an ad account
Get the available TikTok Series within an ad account
Get available attribution sources and data sources for an app
Get bid protection statuses
Get bid protection history
Get rule sets within an ad account
Create, update, or delete a rule set within an ad account
Get available attribution windows and event count by different settings
Get new advertiser incentive coupons for an ad account
Get performance protection offers for an account
User
Video
Upload a video
Update the name of a video
Get info about videos
Search for videos
Get suggested thumbnails for a video
Verification
Get available verification document types for a region
Upload verification documents
Submit a verification request for your account
Check the verification status of your account
Welcome Messages
Create a welcome message within an ad account
Get welcome messages within an ad account
API Playground
Available endpoints in API Playground
API Service Status Page
Appendix
Return codes
HTTP Status Codes
Enumerations
Permission scope
Location IDs
Location code
Time zone
Interest category
Industries
Brand Profile industry IDs
Currency-specific precision
Mapping between different promotion types
Filterable destination page type for an advertising objective
Advertising Policies
TikTok’s Politics, Governments, and Elections Advertising Policy
TikTok’s Anti-Discrimination Ad Policy
New age restrictions for ads on TikTok
Object ID uniqueness
Upgraded Smart+ ad creative combinations by identity and ad type
Available targeting settings for different targeting optimization modes in Upgraded Smart+ Ad Groups
Available product information settings in Upgraded Smart+ Campaigns
SDK
Before you start
Comparing v1.2 and v1.3
Request
Example
Response
Example
Create a Manual Campaign

Use this endpoint to create a Manual Campaign. Each ad account can have up to 999 campaigns. A campaign can contain one or more ad groups.

Before you migrate your calls to v1.3, please see Migrate campaign management APIs to learn about the highlighted differences between v1.2 and v1.3 campaign management APIs.

To learn about the mapping between TikTok Ads Manager (TTAM) features at the campaign, ad group, and ad levels and the corresponding API configurations, see Mapping between campaign features on TikTok Ads Manager and API configurations.

Important
Starting January 1, 2027, Legacy Manual Flow Creation and Copy APIs will no longer support creating or copying non-Search Legacy Manual Flow campaigns, or creating ad groups, standard ads, or Smart Creative ads under those campaigns, for the following objectives: Sales (PRODUCT_SALES or WEB_CONVERSIONS), App Promotion (APP_PROMOTION), and Lead Generation (LEAD_GENERATION). Requests to the impacted APIs for these scenarios will return an error, and the requested campaign, ad group, ad, or copy task will fail. Migrate affected workflows to the /smart_plus/campaign/create/ endpoint as soon as possible.

Important
By using this endpoint, you agree to TikTok's Online Data Terms.

Online Data Terms: By using this endpoint, to the extent that you and TikTok share personal data for the purposes of your campaign (for example, if you choose to use an advertiser tool such as TikTok Pixel or to work with a measurement partner), you agree to TikTok's Online Data Terms, including the Business Products (Data) Terms, Controller to Controller Data Terms and all component parts.

You agree that Section 13 of the TikTok Commercial Terms of Service shall apply to any and all liability arising under or in connection with the Online Data Terms, whether arising in contract, tort (including without limitation negligence) or otherwise.

For more information, see TikTok Advertiser Tools and Related Terms and TikTok Controller to Controller Data Terms.

Before you start

Review the step-by-step guides in Campaign creation to understand the parameter requirements for different types of campaigns or ads. If the type of ad or campaign you want to create is not covered in the existing guides and you would like to request additional documentation, contact your TikTok representative to submit the request.

Comparing v1.2 and v1.3

The following table outlines the differences between v1.2 and v1.3 endpoints.

Changes	v1.2	v1.3

Endpoint path
	
/v1.2/campaign/create/
	
/v1.3/campaign/create/

Request parameter name
	
budget_optimize_switch
industry_types
	
budget_optimize_on
special_industries

Request parameter data type
	
advertiser_id:number
	
advertiser_id: string

New request parameters
	
/
	
app_id
campaign_type
app_promotion_type
campaign_app_profile_page_state
rf_campaign_type
request_id
campaign_product_source
postback_window_mode
is_advanced_dedicated_campaign
rta_id
rta_product_selection_enabled
disable_skan_campaign
catalog_enabled
rta_bid_enabled
virtual_objective_type
sales_destination
is_search_campaign
po_number

Request parameters deprecated in v1.3
	
/
	
budget_optimize_switch
bid_type
deep_bid_type
roas_bid
optimize_goal

Response parameters
	
We now return the full info of ad entity (including new parameters app_id, app_promotion_type, campaign_app_profile_page_state, rf_campaign_type,disable_skan_campaign, bid_align_type, catalog_enabled, rta_bid_enabled,virtual_objective_type, sales_destination, and po_number) in v1.3. For details, see the "Response" section on this page.
Request

Endpoint https://business-api.tiktok.com/open_api/v1.3/campaign/create/

Method POST

Header

Field	Data Type	Description

Access-Token Required
	
string
	
Authorized access token. For details, see Authentication.

Content-Type Required
	
string
	
Request message type
Allowed format: application/json.

Parameters

Field	Data Type	Description

advertiser_id Required
	
string
	
Advertiser ID.

objective_type Required
	
string
	
Advertising objective.

For enum values and descriptions, see Objectives.

app_promotion_type Conditional
	
string
	
Required when objective_type is APP_PROMOTION.
App promotion type.
Enum values:
APP_INSTALL: App install. Get new users to install your app.
APP_RETARGETING: App retargeting. Re-engage existing users to take action in your app.
APP_PREREGISTRATION: App pre-registration. Get new users to pre-register before your app launches. To learn about how to create App Pre-registration ads, refer to here.

Note:

APP_INSTALL can be used in an iOS14 Dedicated Campaign, while APP_RETARGETING and APP_PREREGISTRATION cannot be used.
App Pre-Registration is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.

virtual_objective_type
	
string
	
The new objective type.

Enum value: SALES.

Use this field to create a campaign with the Sales objective, the combined objective for Website Conversions and Product Sales objectives. Learn more about the Sales objective.

sales_destinationConditional
	
string
	
Required and valid only when virtual_objective_type is specified.

Sales destination, the destination where you want to drive your sales.

Enum values:
TIKTOK_SHOP: TikTok Shop. Drive sales on your TikTok Shop.
WEBSITE: Website. Drive sales on your website.
APP: App. Drive sales on your app (product catalog required).
WEB_AND_APP: Website and app. Drive sales on both your website and your app.
To learn about how to create ads with this setting, see Create ads with Website and App Optimization.

Note: Creating ads with Website and App Optimization (with sales_destination set to WEB_AND_APP) is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.

is_search_campaign
	
boolean
	
Whether to create a Search Ads Campaign.
With Search Ads Campaigns, you can select keywords and serve ads within TikTok's search result page. To learn more about how to create such campaigns, see Create Search Ads Campaigns.

Supported values: true, false.

Note:

Search Ads Campaigns are currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.
Once set, this field cannot be updated.

campaign_type
	
string
	
Campaign type.

Enums values: REGULAR_CAMPAIGN, IOS14_CAMPAIGN.

The value IOS14_CAMPAIGN supports the advertising objectives of PRODUCT_SALES and APP_PROMOTION( its app_promotion_type = APP_INSTALL) .
If app_promotion_type is specified as APP_RETARGETING or APP_PREREGISTRATION, campaign_type can only be set to REGULAR_CAMPAIGN.
For iOS Dedicated Campaigns with other objectives, set campaign_type as REGULAR_CAMPAIGN.

To learn more about Dedicated Campaigns, see Dedicated Campaign.

app_id Conditional
	
string
	
Required when the campaign is an iOS 14 Dedicated Campaign (camapign_type=IOS14_CAMPAIGN) with the advertising objective (objective_type) as PRODUCT_SALES, or APP_PROMOTION( its app_promotion_type = APP_INSTALL).

The Application ID of the promoted app.

You can get app_id by using the /app/list/ endpoint.

Note: You cannot specify an App that has not activated the SAN module on your MMP through this field to create iOS Dedicated Campaigns. To ensure that TikTok SAN integration is enabled for your App, see How to transition to SAN for existing apps and How to integrate to SAN for new apps.

is_advanced_dedicated_campaign
	
boolean
	
Whether the campaign is an Advanced Dedicated Campaign. Advanced Dedicated Campaigns leverage advanced delivery models that benefit from real-time signals.

Enum values: true, false.
Default value: false.

To learn about how to create such campaigns, see Create Advanced Dedicated Campaigns.

Note: Once set, this field cannot be updated.

disable_skan_campaign
	
boolean
	
Valid only when the following conditions are all met:
objective_type is APP_PROMOTION.
app_promotion_type is APP_INSTALL.
campaign_type is IOS14_CAMPAIGN.
app_id is set to the ID of an iOS app that is eligible for Advanced Dedicated Campaigns. To confirm whether an app is eligible for Advanced Dedicated Campaigns, use /app/list/ and check the returned advanced_dedicated_campaign_allowed.

Whether to disable SKAN (SKAdNetwork) attribution, Apple's conversion attribution solution for iOS campaigns

Enum values:
true: To disable SKAN attribution. The campaign will not be bound by Dedicated Campaign quota limits and you will be able to retrieve Self Attribution Network (SAN) metrics for the campaign. However, you cannot retrieve SKAN reporting metrics for the campaign. Learn more about SAN integration.
For a Dedicated Campaign using an app that is eligible for Advanced Dedicated Campaigns, you need to enable SKAN attribution or Advanced Dedicated Campaign or both. You cannot disable SKAN attribution and Advanced Dedicated Campaign simultaneously.
false: To enable SKAN attribution. The campaign will be bound by Dedicated Campaign quota limits and you will be able to retrieve SKAN metrics for the campaign.
If you enable Advanced Dedicated Campaign by setting is_advanced_dedicated_campaign to true simultaneously, you'll be able to retrieve both SAN and SKAN reporting metrics for the campaign.

Note:

Disabling SKAN attribution for Dedicated Campaigns is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.
If you are allowlisted for disabling SKAN attribution for Dedicated Campaigns, you cannot set bid_type to BID_TYPE_CUSTOM at the ad group level when the following conditions are all met:
At the campaign level:
is_advanced_dedicated_campaign is false.
disable_skan_campaign is false.
At the ad group level:
optimization_goal is INSTALL or IN_APP_EVENT.
Once set, this field cannot be updated.
Getting access to Advanced Dedicated Campaign requires the app to meet certain criteria. If your app is ineligible for Advanced Dedicated Campaign, reach out to your TikTok representative. Your TikTok representative will be able to provide troubleshooting support to help your app get access to Advanced Dedicated Campaign.

campaign_app_profile_page_state
	
string
	
Whether to use app profile page to optimize delivery.

Enum values: ON, OFF.

Default value: OFF.

You can use the field only when objective_type is APP_PROMOTION and your campaign is an iOS14 Dedicated Campaign. Otherwise, an error will occur.

rf_campaign_type
	
string
	
When objective_type is specified as RF_REACH, use this field to set the campaign as a TikTok Pulse campaign, then you can get available premium contextual tags.

Do not pass in this field when objective_type is not specified as RF_REACH.

Enum values: STANDARD (Reach & Frequency campaign), PULSE(TikTok Pulse campaign).

Note:

This is an allowlist-only feature. If you would like to access it, please contact your TikTok representative.
This field cannot be updated after creation.
If you select rf_campaign_type to PULSE , then you must enter contextual tags of PREMIUM type in the contextual_tag_ids field in /adgroup/rf/create/. In this case, the CPM in your ad group is fixed.
If you set rf_campaign_type to PULSE, then the targeting locations cannot be updated in /adgroup/rf/update/.
If you set rf_campaign_type to PULSE, then feed_type cannot be TOP_FEED in /adgroup/rf/create/.

campaign_product_source Conditional
	
string
	
Required when objective_type is set to PRODUCT_SALES.
Product source of the campaign.
Enum values:
CATALOG: Catalog.
STORE: TikTok Shop, or TikTok Showcase.

Note:

The objective PRODUCT_SALES is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.
For Video Shopping Ads, the product source setting at the campaign level determines the product source available at the ad group level:
If this field is set to CATALOG, you need to set the product_source of ad groups under the campaign to CATALOG.
If this field is set to STORE, you need to set the product_source of ad groups under the campaign to STORE or SHOWCASE.

catalog_enabled
	
boolean
	
Whether to use your catalog to automatically advertise relevant products or services to people based on their unique interests, intent and actions.

Supported values: true, false.

Default value: false.

Set this field to true only when you want to create Automotive Ads for Inventory or Automotive Ads for Models.

When the following conditions are met, the field will be overwritten to true:
objective_type is PRODUCT_SALES.
campaign_product_source is CATALOG.

Note: Once set, this field cannot be updated.

campaign_name Required
	
string
	
Campaign name.

Length limit: 512 characters. Emoji is not supported.

Each word in Chinese or Japanese counts as two characters, while each letter in English counts as one character.

request_id
	
string
	
Request ID with which you can create campaigns with duplicate names.
To create campaigns with duplicate names, send two requests for creating campaigns with the same campaign_name and different request_id.

It also supports idempotency to prevent you from sending the same request twice within 10 seconds. If you retry requests with the same request ID multiple times within 10 seconds, then only one will succeed.

It is different from the request_id returned in the response parameters, which is used to uniquely identify an HTTP request.

The value should be a string representation of a 64-bit integer number.

Example: 123456789

special_industries
	
string[]
	
Special ad categories.

By selecting a housing, employment, or credit category for your campaign, you certify not to use TikTok to discriminate based on protected characteristics in ads relating to housing, employment, or credit and to adhere to TikTok's special ad category policy.

Once you use this field to indicate that your campaign is promoting opportunities in any of the ad categories, the targeting options at the ad group level will be limited to help you comply with anti-discrimination laws in these categories. See Targeting requirements for ad groups in a campaign with special ad categories to learn about the requirements.

Enum values:
HOUSING: Ads for real estate listings, homeowners insurance, mortgage loans or other related opportunities.
EMPLOYMENT: Ads for job offers, internship, professional certification programs or other related opportunities.
CREDIT: Ads for credit card offers, auto loans, long-term financing or other related opportunities.

Note:

Using special ad categories in Shopping Ads with campaign product source as Catalog and in Shopping Ads with campaign product source as non-Catalog are currently separate allowlist-only features. If you would like to access them, please contact your TikTok representative.
This field is generally available to advertisers registered in America or Canada. Advertisers who are not registered in America or Canada but want to target these countries with special ad categories need to apply for an additional allowlist.
Once you select special ad categories for a campaign, you can remove the special ad categories, but you cannot change them or enable the special ad categories for an existing campaign if the special ad categories are currently disabled.

budget_optimize_on
	
boolean
	
Whether to enable Campaign Budget Optimization (CBO).

Enum values: true (enabled).

For details about CBO, see Campaign Budget Optimization.

Note: CBO for Video Shopping Ads with product source as catalog is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.

budget_mode Conditonal
	
string
	
Required when objective_type is NOT RF_REACH.
When objective_type is RF_REACH, budget_mode only supports BUDGET_MODE_INFINITE.

Budget mode.

When Campaign Budget Optimization (CBO) is enabled, budget_mode at the campaign level supports the following enum values:
BUDGET_MODE_TOTAL: Lifetime budget.
BUDGET_MODE_DYNAMIC_DAILY_BUDGET: Dynamic daily budget. It is the average daily budget over a week. Daily costs will not exceed 125% of the average daily budget. Weekly costs will not exceed the average daily budget * 7.
When objective_type is TRAFFIC, APP_PROMOTION, WEB_CONVERSIONS, LEAD_GENERATION, PRODUCT_SALES (Video Shopping Ads only), REACH, VIDEO_VIEWS, or ENGAGEMENT, and you want to set a non-lifetime budget, set this field to BUDGET_MODE_DYNAMIC_DAILY_BUDGET.

Note: BUDGET_MODE_DYNAMIC_DAILY_BUDGET for campaign objectives REACH, VIDEO_VIEWS, and ENGAGEMENT is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.

BUDGET_MODE_DAY: Daily budget.
When objective_type is REACH, VIDEO_VIEWS, or ENGAGEMENT, we recommend that you use dynamic daily budget (BUDGET_MODE_DYNAMIC_DAILY_BUDGET) instead of daily budget (BUDGET_MODE_DAY).

When CBO is disabled, budget_mode at the campaign level supports the following enum values:
BUDGET_MODE_INFINITE: Unlimited budget.
BUDGET_MODE_TOTAL: Lifetime budget.
BUDGET_MODE_DAY: Daily budget.

Note: For non-CBO campaigns, BUDGET_MODE_DAY is deprecated for campaign objectives REACH, VIDEO_VIEWS, and ENGAGEMENT.

To learn about how to set budget modes, see Budget.

budget Conditional
	
float
	
Required when budget_mode is BUDGET_MODE_DAY or BUDGET_MODE_DYNAMIC_DAILY_BUDGET or BUDGET_MODE_TOTAL.

Campaign budget.

To learn about the minimum budget and how to set budget modes, see Budget. To directly see the daily budget value range for a currency, see Currency-Daily budget value range.

rta_id
	
string
	
Realtime API (RTA) ID, the RTA strategy identifier.

To obtain the list of RTA IDs associated with your ad account, contact your TikTok representative.
To learn about the prerequisites for and the steps of enabling RTA for your ads, see Realtime API.

Note: Enabling RTA for your ads is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative. You will need to complete the onboarding process to be able to receive and respond to RTA requests sent to your system first.

rta_bid_enabled
	
boolean
	
Whether to use RTA bid.

Supported values:
true: enabled.
false: not enabled.
Default value: false.

You can only set this field to true when the following conditions are met:
objective_type is set to APP_PROMOTION, WEB_CONVERSIONS, or PRODUCT_SALES.
rta_id is passed.

Note: Enabling RTA bid is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.

rta_product_selection_enabled
	
boolean
	
Whether to use RTA to automatically select products.

Enum values:
true: enabled.
false: not enabled.
Default value: false.

You can only set this field to true when the following conditions are met:
objective_type is set to PRODUCT_SALES.
campaign_product_source is set to CATALOG.
rta_id is passed.

operation_status
	
string
	

Note

For Reach & Frequency campaigns, please specify operation_status as ENABLE or do not pass in operation_status. Do not specify operation_status as DISABLE.

The status of the campaign when created. Enum values:
ENABLE : The campaign is enabled when created.
DISABLE : The campaign is disabled when created.
Default value: ENABLE.
If you want to update the status of the campaign after creation, use the /campaign/status/update/ endpoint.

postback_window_mode
	
string
	
Valid only when campaign_type is IOS14_CAMPAIGN and operation_status is DISABLE.

You can specify this field when you create a disabled campaign or when you disable an existing campaign by using /campaign/status/update/. The recommended practice is to specify this field when disabling an existing campaign.

The mode that determines which SKAN (SKAdNetwork) 4.0 postback you want to secure. Options with longer windows require more time to receive, and as a result, more time to release the campaign back to the available number.

Enum values:
POSTBACK_WINDOW_MODE1: This option secures the first postback, which corresponds to the 0-2 day attribution window. The data can take up to 4 days to return, and the campaign will wait for 4 days to release the campaign quota.
POSTBACK_WINDOW_MODE2: This mode secures the first two postbacks, which correspond to the 3-7 day attribution window. The data can take up to 13 days to return, and the campaign will wait for 13 days to release the campaign quota.
POSTBACK_WINDOW_MODE3: This mode secures all three postbacks, which correspond to the 8-35 day attribution window. The data can take up to 41 days to return, and the campaign will wait for 41 days to release the campaign quota.

To learn more about SKAN 4.0 attribution window configuration and campaign quota, see Dedicated Campaigns.

Note:

If you have set up Mobile Measurement Partner (MMP) Tracking with Adjust, Airbridge, Appsflyer, Branch, Kochava, or Singular for your App and your MMP SDK version is updated to a SKAN 4.0 supported SDK, you can transition your App to SKAN 4.0 on Events Manager. To learn about how to set up MMP tracking for your App, see How to Set Up App Attribution in TikTok Ads Manager. To learn more about how to transition your App to SKAN 4.0, see About SKAN 4.0 and TikTok and How to transition to SKAN 4.0.
Once set, this field cannot be updated.
If operation_status is set to ENABLE or not passed, this field will be ignored.
If you pass in this field when you have not enabled SKAN 4.0 for your App (app_id), an error will occur.
If this field is not passed when campaign_type is set to IOS14_CAMPAIGN, operation_status is set to DISABLE, and you have enabled SKAN 4.0 for your App, this field will default to POSTBACK_WINDOW_MODE1.
If you have enabled SKAN 4.0 for your App, ensure that you target devices running iOS 16.1 and later so that you can receive SKAN 4.0 postbacks. To only target iOS 16.1+ devices, set min_ios_version to 16.1 at the ad group level.

po_number
	
string
	
PO (purchase order) number.
PO numbers are useful for invoice tracking and reconciliation.

Learn more about PO numbers on monthly invoices.
Example
curl --location --request POST 'https://business-api.tiktok.com/open_api/v1.3/campaign/create/' \ --header 'Access-Token: {{Access-Token}}' \ --header 'Content-Type: application/json' \ --data '{ "advertiser_id": "{{advertiser_id}}", "objective_type": "TRAFFIC", "campaign_name": "{{campaign_name}}", "budget_mode": "BUDGET_MODE_TOTAL", "budget": {{budget}} }'
Response
Field	Data Type	Description

code
	
number
	
The response code. For the complete list of response codes and descriptions, see Appendix - Return Codes.

message
	
string
	
The response message. For details, see Appendix - Return Codes.

request_id
	
string
	
The log id of a request, which uniquely identifies the request.

data
	
object
	
Returned data.

advertiser_id
	
string
	
Advertiser ID.

campaign_id
	
string
	
Campaign ID.

create_time
	
string
	
Time at which the campaign was created.

modify_time
	
string
	
Time at which the campaign was Modified.

objective_type
	
string
	
Advertising objective.

For enum values, see Enumeration-Advertising Objectives.

app_promotion_type
	
string
	
App promotion type.

Enum values:
APP_INSTALL: App install. Get new users to install your app.
APP_RETARGETING: App retargeting. Re-engage existing users to take action in your app.
APP_PREREGISTRATION: App pre-registration. Get new users to pre-register before your app launches.

virtual_objective_type
	
string
	
The new objective type.

Enum value: SALES.

Use this field to create a campaign with the Sales objective, the combined objective for Website Conversions and Product Sales objectives. Learn more about the Sales objective.

sales_destination
	
string
	
Sales destination, the destination where you want to drive your sales.

Enum values:
TIKTOK_SHOP: TikTok Shop. Drive sales on your TikTok Shop.
WEBSITE: Website. Drive sales on your website.
APP: App. Drive sales on your app (product catalog required).
WEB_AND_APP: Website and app. Drive sales on both your website and your app.

is_search_campaign
	
boolean
	
Whether the campaign is a Search Ads Campaign. With Search Ads Campaigns, you can select keywords and serve ads within TikTok's search result page.

Supported values: true, false.

is_smart_performance_campaign
	
boolean
	
Whether the campaign is an automated campaign type.

Supported values:
true: The campaign is either a Smart+ Campaign or a Smart Performance Web Campaign.
false: The campaign is a standard campaign type.

Note: If is_smart_performance_campaign is true and objective_type is WEB_CONVERSIONS, you can confirm whether the web campaign is a Smart+ Web Campaign or Smart Performance Web Campaign by checking the returned spc_type from /campaign/spc/get/.

campaign_type
	
string
	
Campaign Type, which indicates the campaign is a regular campaign or iOS 14 campaign.

Enum values: REGULAR_CAMPAIGN, IOS14_CAMPAIGN.

app_id
	
string
	
The Application ID of the promoted app.

You can get app_id by using the /app/list/ endpoint.

is_advanced_dedicated_campaign
	
boolean
	
Whether the campaign is an Advanced Dedicated Campaign. Advanced Dedicated Campaigns leverage advanced delivery models that benefit from real-time signals.

Enum values: true, false.

disable_skan_campaign
	
boolean
	
Whether to disable SKAN (SKAdNetwork) attribution, Apple's conversion attribution solution for iOS campaigns.

Enum values:
true: To disable SKAN attribution. The campaign will not be bound by Dedicated Campaign quota limits and you will be able to retrieve Self Attribution Network (SAN) metrics for the campaign. However, you cannot retrieve SKAN reporting metrics for the campaign. Learn more about SAN integration.
false: To enable SKAN attribution. The campaign will be bound by Dedicated Campaign quota limits and you will be able to retrieve SKAN metrics for the campaign.

bid_align_type
	
string
	
The attribution type for the Dedicated Campaign. The type determines which attribution network the target CPA (conversion_bid_price) or ROAS (roas_bid) at the ad group level is based on.

Enum values:
SAN: SAN.
SKAN: SKAN.

campaign_app_profile_page_state
	
string
	
Indicates the status of App Profile Page.

Enum values: INVALID, UNSET, ON, OFF.

rf_campaign_type
	
string
	
When objective_type is specified as RF_REACH, this field shows whether the campaign has been set as a TikTok Pulse campaign.

Enum values: STANDARD (Reach & Frequency campaign), PULSE (TikTok Pulse campaign).

campaign_product_source
	
string
	
Returned only when objective_type for the campaign is PRODUCT_SALES and the product source is configured for the campaign.

Product source of the campaign.

Enum values:
CATALOG : Catalog.
STORE: TikTok Shop, or TikTok Showcase.

catalog_enabled
	
boolean
	
Whether to use your catalog to automatically advertise relevant products or services to people based on their unique interests, intent and actions.

campaign_name
	
string
	
Campaign name.

special_industries
	
string[]
	
Special ad categories.

Enum values:
HOUSING: Ads for real estate listings, homeowners insurance, mortgage loans or other related opportunities.
EMPLOYMENT: Ads for job offers, internship, professional certification programs or other related opportunities.
CREDIT: Ads for credit card offers, auto loans, long-term financing or other related opportunities.

budget_optimize_on
	
boolean
	
Returned only for campaigns with CBO enabled.

Whether CBO is enabled.

Enum values: true (enabled).

For details about CBO, see Campaign Budget Optimization.

bid_type
	
string
	
Bidding strategy on the campaign level.

deep_bid_type
	
string
	
Bidding strategy for in-app events.

For enum values and their descriptions, see Enumeration - Deep-level Bidding Strategy.

roas_bid
	
float
	
ROAS goal for Value Optimization.

optimization_goal
	
string
	
Optimization goal.

budget_mode
	
string
	
Budget mode.

Enum values:
BUDGET_MODE_INFINITE: Unlimited budget.
BUDGET_MODE_TOTAL: Lifetime budget.
BUDGET_MODE_DAY : Daily budget.
BUDGET_MODE_DYNAMIC_DAILY_BUDGET: Dynamic daily budget. It is the average daily budget over a week. Daily costs will not exceed 125% of the average daily budget. Weekly costs will not exceed the average daily budget * 7.

budget
	
float
	
Campaign budget.

rta_id
	
string
	
Realtime API (RTA) ID, the RTA strategy identifier.

rta_bid_enabled
	
boolean
	
Whether to use RTA bid.

Supported values:
true: enabled.
false: not enabled.

rta_product_selection_enabled
	
boolean
	
Whether to use RTA to automatically select products.

Enum values:
true: enabled.
false: not enabled.

operation_status
	
string
	
Operation status.

Enum values:
ENABLE : The campaign is enabled (in 'ON' status).
DISABLE: The campaign is disabled (in 'OFF' status).

secondary_status
	
string
	
Campaign status (Secondary status).

postback_window_mode
	
string
	
The mode that determines which SKAN 4.0 postback you want to secure.

Enum values:
POSTBACK_WINDOW_MODE1: This option secures the first postback, which corresponds to the 0-2 day attribution window. The data can take up to 4 days to return, and the campaign will wait for 4 days to release the campaign quota.
POSTBACK_WINDOW_MODE2: This mode secures the first two postbacks, which correspond to the 3-7 day attribution window. The data can take up to 13 days to return, and the campaign will wait for 13 days to release the campaign quota.
POSTBACK_WINDOW_MODE3: This mode secures all three postbacks, which correspond to the 8-35 day attribution window. The data can take up to 41 days to return, and the campaign will wait for 41 days to release the campaign quota.

is_new_structure
	
boolean
	
Whether the campaign is a new structure (for the same campaign, the structure of campaign, ad groups and ads are the same)

objective
	
string
	
Campaign type (application or landing page).

Enum values: APP(application), LANDING_PAGE(Landing page).

po_number
	
string
	
PO (purchase order) number.
PO numbers are useful for invoice tracking and reconciliation.

Learn more about PO numbers on monthly invoices.
Example
HTTPS/1.1 200 OK { "code": 0, "message": "OK", "request_id": "{{request_id}}", "data": { "operation_status": "ENABLE", "modify_time": "{{modify_time}}", "create_time": "{{create_time}}", "campaign_id": "{{campaign_id}}", "roas_bid": 0, "campaign_name": "{{campaign_name}}", "campaign_type": "REGULAR_CAMPAIGN", "is_new_structure": true, "advertiser_id": "{{advertiser_id}}", "is_smart_performance_campaign": false, "objective": "LANDING_PAGE", "secondary_status": "CAMPAIGN_STATUS_ENABLE", "budget_mode": "BUDGET_MODE_TOTAL", "budget": {{budget}}, "objective_type": "TRAFFIC", "deep_bid_type": null } }
Was the information helpful?
Yes
No