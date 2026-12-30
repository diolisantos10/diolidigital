---
titulo: "Marketing API — /report/integrated/get/ (relatórios: dimensões, métricas, filtros)"
url: https://business-api.tiktok.com/portal/docs?id=1740302848100353
capturado_em: 2026-12-30
hash: 7b1aa8656f133726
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
Comparing v1.2 and v1.3
Request
Example
Retrieving the ad (asset group) level data of an Upgraded Smart+ Ad Group through a basic report
Retrieving the creative level data of an Upgraded Smart+ Ad Group through a basic report
Filtering by Upgraded Smart+ Ad (Asset Group) IDs through ad_id_v2
Response
Example
Retrieving the ad (asset group) level data of Upgraded Smart+ Ads in a basic report
Retrieving the creative level data of Upgraded Smart+ Ads in a basic report
Filtering by Upgraded Smart+ Ad (Asset Group) IDs through ad_id_v2
Run a synchronous report

Use this endpoint to create a synchronous report task.

This endpoint can currently return the reporting data of up to 20,000 advertisements. If your number of advertisements exceeds 20,000, please use campaign_ids / adgroup_ids / ad_ids as a filter to obtain the reporting data of all advertisements in batches. If you use campaign_ids / adgroup_ids / ad_ids as a filter, you can pass in up to 100 IDs at a time.

To learn about how to run a synchronous report, see Run a synchronous report.
To find out the supported dimensions, metrics, and use cases for different report types, see Report types.
To learn about the relationship between advertising service type, report type and report data level, see Overview-Data level.
To find out answers to common questions regarding reporting, see FAQ.

Important
If you want to retrieve the reporting data of GMV Max Campaigns, run GMV Max Campaign reports for your Product GMV Max Campaigns or Live GMV Max Campaigns using /gmv_max/report/get/ instead.

Note
If you compare the synchronous report with a report downloaded from TTAM (TikTok Ads Manager）, you will discover data inconsistency because the downloaded report should be compared with its counterpart, an asynchronous report, rather than a synchronous report. Both the TTAM downloaded report and the API asynchronous report do not implement the 20,000-truncation for ads.

Comparing v1.2 and v1.3

The following table outlines the differences between v1.2 and v1.3 endpoints.

Changes	v1.2	v1.3

Endpoint path
	
/v1.2/reports/integrated/get/
	
/v1.3/report/integrated/get/

Request parameter name
	
filters
	
filtering

Request parameter data type
	
advertiser_id: number
	
advertiser_id: string

Request parameter deprecated in v1.3
	
/
	
lifetime(replaced by the new request parameter query_lifetime)

New request parameter
	
/
	
query_lifetime
bc_id
enable_total_metrics
advertiser_ids

Response parameter data type
	
advertiser_id: number
campaign_id: number
adgroup_id: number
ad_id: number
	
advertiser_id: string
campaign_id: string
adgroup_id: string
ad_id: string

New response parameter
	
/
	
X-Tt-Ads-Throttle: string
contextual_tag: string

Dimensions
	
/
	
See the corresponding articles under Report types to find out the dimension changes in each report type.

Metrics
	
/
	
See the corresponding articles under Report types to find out the metric changes in each report type.
Request

Endpoint https://business-api.tiktok.com/open_api/v1.3/report/integrated/get/

Method GET

Header

Field	Data Type	Description

Access-Token Required
	
string
	
Authorized access token. For details, see Authentication.

Parameters

Field	Data Type	Description

advertiser_id Conditional
	
string
	
You need to pass in either advertiser_id/advertiser_ids or bc_id.
When report_type is set to BASIC or AUDIENCE, pass in advertiser_id or advertiser_ids. If you pass in both advertiser_id and advertiser_ids, advertiser_id will be ignored.
When report_type is set to PLAYABLE_MATERIAL, CATALOG, or TT_SHOP, pass in advertiser_id.
When report_type is set to BC, pass in bc_id.

Advertiser ID.

advertiser_ids conditional
	
string[]
	
When report_type is set to BASIC or AUDIENCE, you need to pass in either advertiser_id or advertiser_ids. If you pass in both advertiser_id and advertiser_ids, advertiser_id will be ignored.
Valid when report_type is BASIC or AUDIENCE.

A list of advertiser IDs.
Max size: 5.

Please be aware of the following information when working with this field:
When advertiser_ids is used, we will return up to 20,000 IDs in response. The cutoff logic for IDs is based on the creation time of campaigns, ad groups, or ads in descending order, but we cannot guarantee that each advertiser will have an evenly distributed number of IDs.
When advertiser_ids is used, the returned metrics data in the response will include currency, timezone, and advertiser_id.
Different advertisers might have different time zones. You can use multi_adv_report_in_utc_time to determine whether the data returned should be set to the UTC+0 timezone for all advertisers or set to the local timezone for each respective advertiser.
Different advertisers might have different currencies, and we will return the corresponding currency for each advertiser in the returned metrics. These metric data will be presented without a decimal point. For instance, a spend of "100 USD" will be displayed as 100 without any decimal indicator such as ".000".
If you want to view the total added-up metrics for all advertiser IDs, enable enable_total_metrics in your request. The returned total_metrics in the response will include currency, timezone, and advertiser_id, but all with a value of -.

Note:

If you use advertiser_ids but do not include any ID dimensions in the dimensions field, we will return 0 as the value for currency, timezone, and advertiser_id and - as the value of cost-related metrics, such as spend, in the metrics object of the response.
The advertisers specified in advertiser_ids should all belong to the same TikTok for Business user. Otherwise, an error will occur. Use /oauth2/advertiser/get/ to retrieve a list of advertiser IDs that belong to the same TikTok for Business user.

bc_id Conditional
	
string
	
You need to pass in either advertiser_id/advertiser_ids or bc_id.
When report_type is set to BASIC or AUDIENCE,, pass in advertiser_idor advertiser_ids.
When report_type is set to PLAYABLE_MATERIAL, CATALOG, or TT_SHOP, pass in advertiser_id.
When report_type is set to BC, pass in bc_id.

ID of a Business Center that you have access to.

To get a list of Business Centers that you have access to, use /bc/get/.

service_type
	
string
	
Not supported when report_type is BC.

Ad service type.

Enum values:
AUCTION: auction ads, or both auction ads and reservation ads.
RESERVATION (deprecated) : reservation ads.

Default value when report_type is not set to BC: AUCTION.

Note: To retrieve the reporting data of TopView ads, use the basic reports or audience reports and specify the value RESERVATION_TOP_VIEW for the buying_type filter.

report_type Required
	
string
	
Report type.

Enum values:
BASIC: basic report.
AUDIENCE: audience report.
PLAYABLE_MATERIAL: playable ads report.
CATALOG: DSA report.
BC: Business Center report.
TT_SHOP (to-be-deprecated): GMV max ads report.

When service_type is AUCTION, BASIC, AUDIENCE, PLAYABLE_MATERIAL, CATALOG, and TT_SHOP reports are all supported.
When report_type is BC, you don't need to pass service_type.

Important: GMV max ads reports (with report_type as TT_SHOP) only provide limited data and will be deprecated in the next API version. To ensure a smooth integration experience, run GMV Max Campaign reports for your Product GMV Max Campaigns or Live GMV Max Campaigns using /gmv_max/report/get/ instead.

data_level Conditional
	
string
	
Not supported when report_type is BC.
Required when report_type is BASIC,AUDIENCE or CATALOG.

The data level that you'd like to query in reports.

Enum values:
AUCTION_AD: auction ads or both auction ads and reservation ads, ad level.
AUCTION_ADGROUP: auction ads or both auction ads and reservation ads, ad group level.
AUCTION_CAMPAIGN: auction ads or both auction ads and reservation ads, campaign level.
AUCTION_ADVERTISER: auction ads or both auction ads and reservation ads, advertiser level.
RESERVATION_AD(deprecated): reservation ads, ad level.
RESERVATION_ADGROUP(deprecated): reservation ads, ad group level.
RESERVATION_CAMPAIGN(deprecated): reservation ads, campaign level.
RESERVATION_ADVERTISER(deprecated): reservation ads, advertiser level.

Note:

If you specify this field as AUCTION_ADVERTISER, data of all Auction Ads and Reservation Ads under the advertiser account will be returned.
When report_type is BASIC, AUDIENCE or CATALOG:
If you set this field to AUCTION_CAMPAIGN, the data for all ads under undeleted auction campaigns will be returned, because by default the campaign_status filter is applied and defaults to STATUS_NOT_DELETE.
If you set this field to AUCTION_ADGROUP, the data for all ads under undeleted auction ad groups will be returned, because by default the adgroup_status filter is applied and defaults to STATUS_NOT_DELETE.
If you set this field to AUCTION_AD, only the data for undeleted ads under all auction campaigns will be returned, because by default the ad_status filter is applied and defaults to STATUS_NOT_DELETE.
If you want to get the data for all ads under all auction campaigns, set the ad_status filter to STATUS_ALL (filtering=[{"field_name":"ad_status","filter_type":"IN","filter_value":"[\"STATUS_ALL\"]"}]).
When report_type is TT_SHOP, you can only set this field to AUCTION_ADVERTISER or AUCTION_CAMPAIGN.

dimensions Required
	
string[]
	
Grouping conditions. For example: ["campaign_id", "stat_time_day"] indicates that both campaign_id and stat_time_day (days) are grouped.

Different report types support different dimensions.
Supported dimensions in basic reports
Supported dimensions in audience reports
Supported dimensions in playable ad reports
Supported dimensions in DSA reports
Supported dimensions in Business Center reports
Supported dimensions in GMV max ads reports

Note:

If report_type is not set to BC:
When dimensions contains stat_time_day, the query time range cannot exceed 30 days.
When dimensions contains stat_time_hour, the query time range cannot exceed 1 day.
If your query dimensions contains more than xx_id and there is no ads reporting within the query time range, an empty list will be returned.

metrics
	
string[]
	
Metrics to query.

Different report types support different metrics. For supported metrics for each report type, see the corresponding articles under Report types.

When report_type is set to BASIC, AUDIENCE, PLAYABLE_MATERIAL, or CATALOG, the default value is ["spend", "impressions"].
When report_type is set to BC, the default value is all the metrics supported by the dimension grouping specified through dimensions.
When report_type is set to TT_SHOP, the default value is ["spend", "billed_cost"].

Note that the amount of currency metrics are based on the currency set by the advertiser's account.

enable_total_metrics
	
boolean
	
Whether to enable the total added-up data for your requested metrics.
When enable_total_metrics is enabled, we will provide the aggregate data for all pages as you query different pages. Under this condition, you only need to specify this field when requesting data for the first page.
Due to the 20,000-truncation limitation, when enable_total_metrics is enabled, we will provide the total added-up data for up to 20,000 IDs.

Note:

It only supports auction basic reports and GMV max ads reports.
It is only valid when one ID dimension and(or) stat_time_day is specified in the dimensions field. Examples: ["campaign_id"], ["campaign_id", "stat_time_day"].
It can not be used in the sandbox environment.

start_date Conditional
	
string
	
This field is required when query_lifetime is false or not specified.

Query start date (closed interval) in the format of YYYY-MM-DD. The date is based on the ad account time zone.

Note:

When report_type is not set to BC and the value of dimensions does not include stat_time_day, the maximum time range you can specify through start_date and end_date is 365 days.
When report_type is not set to BC and the value of dimensions includes stat_time_day, the maximum time range you can specify through start_date and end_date is 30 days.
When report_type is set to BC, the maximum time range you can specify through start_date and end_date is 365 days.

end_date Conditional
	
string
	
This field is required when query_lifetime is false or not specified.

Query end date (closed interval) in the format of YYYY-MM-DD. The date is based on the ad account time zone.

Note:

When report_type is not set to BC and the value of dimensions does not include stat_time_day, the maximum time range you can specify through start_date and end_date is 365 days.
When report_type is not set to BC and the value of dimensions includes stat_time_day, the maximum time range you can specify through start_date and end_date is 30 days.
When report_type is set to BC, the maximum time range you can specify through start_date and end_date is 365 days.

query_lifetime
	
boolean
	
Supported when report_type is BASIC or PLAYABLE_MATERIAL.

Whether to request the lifetime metrics. Default value: False. If query_lifetime = True, the start_date and end_date parameters will be ignored. The lifetime metric name is the same as the normal one.

Note:

Breakdown by time or audience is not supported when querying for lifetime metrics.
Breakdown by location code (country_code) is not supported when querying for lifetime metrics.
Audience reports, DSA reports, Business Center reports, and GMV max ads reports do not support lifetime metrics.

multi_adv_report_in_utc_time
	
boolean
	
Supported when you have used advertiser_ids in your request.

Whether to set the returned metrics in the local timezone of each respective advertiser.

Default value: false. If it is set to true, the returned metrics will be set to the UTC+0 timezone for all advertisers.

order_field
	
string
	
Sorting field.

All supported metrics (excluding attribute metrics) support sorting. Not sorting by default.

order_type
	
string
	
Sorting order.

Enum values: ASC, DESC.

Default value: DESC.

filtering
	
object[]
	
Supported when report_type is BASIC, AUDIENCE, PLAYABLE_MATERIAL, CATALOG, or BC.
Not supported when report_type is TT_SHOP.

Filtering conditions.

Supported filtering conditions vary based on service_type and data_level. For filters supported in different report types, refer to the articles under Report types.

Note:

When you pass in filtering, make sure you specify the fields field_name, filter_type, and filter_value at the same time as an object in a list.
If you want to use country_code as your grouping filter, then please specify country_code in the dimensions field of the request. Note that country_code works with basic report (sync and async), audience report (sync and async), playable ad report (sync only), and Business Center report (sync only).

field_name Conditional
	
string
	
Filter field name.

filter_type Conditional
	
string
	
Filter type.

Enum values:
IN: Contain any of (exact matching). When you use this filter type, the filtered value must be a valid JSON array character string.
CONTAIN_ANY_OF: Contain any of (fuzzy matching). When you use this filter type, the filtered value must be a valid JSON array character string.
MATCH: Match. This filter type is equivalent to like operations in MySQL and supports fuzzy matching.
NOT_IN: Does not contain any of (exact matching). When you use this filter type, the filtered value must be a valid JSON array character string.
GREATER_EQUAL: Greater than or equal to.
GREATER_THAN: Greater than.
LOWER_EQUAL: Less than or equal to.
LOWER_THAN: Less than.
BETWEEN: Between. When you use this filter type, the filtered value must be a valid JSON array character string containing exactly two string values.

filter_value Conditional
	
string
	
The value to filter.

When filter_type is IN ,CONTAIN_ANY_OF, or NOT_IN, filter_value must be a valid JSON array character string.

query_mode to be deprecated
	
string
	
Not supported when report_type is BC.

The way data is queried.

Enum values: REGULAR, CHUNK.

Default value: REGULAR.

With CHUNK mode on, data can be returned much faster in a more stable way. Meanwhile, pagination will not be working with CHUNK.

Note:

CHUNK mode will be deprecated soon. To ensure a smooth integration, we recommend that you do not use this mode.
CHUNK mode is only supported in synchronous basic reports.

page
	
number
	
Current page number.

Default value: 1.

page_size
	
number
	
Pagination size.

Value range: 1-1,000.

Default value: 10.
Example
Retrieving the ad (asset group) level data of an Upgraded Smart+ Ad Group through a basic report
curl --location --request GET 'https://business-api.tiktok.com/open_api/v1.3/report/integrated/get/?advertiser_id={{advertiser_id}}&report_type=BASIC&dimensions=["ad_id_v2","stat_time_day"]&metrics=["campaign_automation_type","ad_name","ad_id_v2","spend","impressions"]&filtering=[{"field_name":"campaign_automation_type","filter_type":"IN","filter_value":"[\"UPGRADED_SMART_PLUS\"]"},{"field_name":"adgroup_ids","filter_type":"IN","filter_value":"[\"{{adgroup_id}}\"]"}]&data_level=AUCTION_AD&start_date=2025-12-03&end_date=2025-12-03&page=1&page_size=1000' \ --header 'Access-Token: {{Access-Token}}'
Retrieving the creative level data of an Upgraded Smart+ Ad Group through a basic report
curl --location --request GET 'https://business-api.tiktok.com/open_api/v1.3/report/integrated/get/?advertiser_id={{advertiser_id}}&report_type=BASIC&dimensions=["ad_id","stat_time_day"]&metrics=["campaign_automation_type","ad_name","ad_id","spend","impressions"]&filtering=[{"field_name":"campaign_automation_type","filter_type":"IN","filter_value":"[\"UPGRADED_SMART_PLUS\"]"},{"field_name":"adgroup_ids","filter_type":"IN","filter_value":"[\"{{adgroup_id}}\"]"}]&data_level=AUCTION_AD&start_date=2025-12-03&end_date=2025-12-03&page=1&page_size=1000' \ --header 'Access-Token: {{Access-Token}}' \
Filtering by Upgraded Smart+ Ad (Asset Group) IDs through ad_id_v2
curl --location --request GET 'https://business-api.tiktok.com/open_api/v1.3/report/integrated/get/' \ --header 'Access-Token: "{{Access-Token}}"' \ --header 'Content-Type: application/json' \ --data '{ "advertiser_id": "{{advertiser_id}}", "service_type": "AUCTION", "report_type": "BASIC", "data_level": "AUCTION_AD", "dimensions": [ "ad_id_v2" ], "metrics": [ "spend", "ad_id_v2" ], "filtering": [ { "field_name": "ad_ids_v2", "filter_type": "IN", "filter_value": "[\"{{ad_id_v2}}\",\"{{ad_id_v2}}\"]" } ], "start_date": "2025-07-01", "end_date": "2025-07-30", "page": "1", "page_size": "1000" }'
Response

Response Header

Field	Data Type	Description

X-Tt-Ads-Throttle
	
string
	
A warning message to indicate the request's over limit issue.
E. g. When the number of ad ids of queried advertiser account is more than 20,000: X-Tt-Ads-Throttle:"Number of ad ids is equal or more than 20k, only return the top 20k id's results, sorting by create time desc order."

Response Parameters

Field	Data Type	Description

code
	
number
	
Response code. For the complete list of response codes and descriptions, see Appendix - Return Codes.

message
	
string
	
Response message. For details, see Appendix - Return Codes.

request_id
	
string
	
The log ID of the request, which uniquely identifies a request.

data
	
object
	
Return data.

total_metrics
	
object
	
The total added-up data for your requested metrics. Returned when you enable enable_total_metrics in the request.

campaign_name
	
string
	
Auction Ads Campaign Name / Reservation Ads Group Name. Metrics that cannot be aggregated, such as campaign_name, will be returned as -.

spend
	
string
	
The total added-up data for spend.

impressions
	
string
	
The total added-up data for impressions.

reach
	
string
	
The total added-up data for reach.

{Other metrics}
	
string
	
The total added-up data for other metrics.

list
	
object[]
	
Data list.

dimensions
	
object
	
All requested dimension data.

advertiser_id
	
string
	
Returned when dimensions contains advertiser_id.

Advertiser ID.

campaign_id
	
string
	
Returned when dimensions contains campaign_id.

Campaign ID.

adgroup_id
	
string
	
Returned when dimensions contains adgroup_id.

Ad Group ID.

ad_id
	
string
	
Returned when dimensions contains ad_id.

Ad ID.

The types of data you can get from this metric include:
the ad level data for Manual Ads.
the ad level data for Smart+ Campaigns.
the creative level data for Upgraded Smart+ Ads.

ad_id_v2
	
string
	
Returned when dimensions contains the dimension ad_id_v2.

Ad ID v2.

The types of data you can get from this metric include:
the ad level data for Manual Ads.
the ad level data for Smart+ Campaigns.
the ad level data for Upgraded Smart+ Ads.

stat_time_day
	
string
	
Returned when dimensions contains stat_time_day.

The time (days) when the reporting occurred.

Format: 2020-01-01 00:00:00.

stat_time_hour
	
string
	
Returned when dimensions contains stat_time_hour.

The time (hours) when the reporting occurred.

Format: 2020-01-01 10:00:00.

ac
	
string
	
Returned when dimensions contains ac.

Audience internet connection types. See Enumeration - Connection Type for details.

age
	
string
	
Returned when dimensions contains age.

Audience age group. See Enumeration - Age Group for details.

country_code
	
string
	
Returned when dimensions contains country_code.

Audience country or region code. For enum values, see Appendix - Location code.

interest_category
	
string
	
Returned when dimensions contains interest_category.

Old first-level interest category.

Note: Old first-level interest categories will be deprecated in the next API version.

interest_category_v2
	
string
	
Returned when dimensions contains interest_category.

New first-level interest category.

Use /tool/interest_category/ endpoint to get the complete list of interest categories.

gender
	
string
	
Returned when dimensions contains gender.

Targeting gender. Enum values: FEMALE, MALE, NONE.

language
	
string
	
Returned when dimensions contains language.

Targeting language. See Enumeration - Languages for details.

placement
	
string
	
Returned when dimensions contains placement.

Placement. See Enumeration - Placement for details.

platform
	
string
	
Returned when dimensions contains platform.

Targeting operating system. See Enumeration - Operating System for details.

contextual_tag
	
string
	
dimensions contains contextual_tag.

Contextual tag.

metrics
	
object
	
All requested metric data.

campaign_name
	
string
	
Auction Ads Campaign Name / Reservation Ads Group Name.

spend
	
string
	
Total spend.

impressions
	
string
	
Number of impression.

reach
	
string
	
Number of reach.

{Other metrics}
	
string
	
For metrics supported in different report types, refer to the articles under Report types.

advertiser_id
	
string
	
Returned when you have specified advertiser_ids in your request.

Advertiser ID.

timezone
	
string
	
Returned when you have specified advertiser_ids in your request.

Your advertiser's timezone.

currency
	
string
	
Returned when you have specified advertiser_ids in your request.

Your advertiser's currency.

campaign_automation_type
	
string
	
Returned when metrics contains the campaign_automation_type metric in the request.

Campaign automation type.

Enum values:
MANUAL: Manual Campaigns.
SMART_PLUS: Smart+ Campaigns.
UPGRADED_SMART_PLUS: Upgraded Smart+ Campaigns. To learn more about Upgraded Smart+ Campaigns, see Upgraded Smart+ Campaign.
When campaign_automation_type is UPGRADED_SMART_PLUS, the returned ad_id_v2 is the ID of the Upgraded Smart+ Ad.
UPGRADED_SMART_PLUS_CREATIVE: Upgraded Smart+ Campaigns. To learn more about Upgraded Smart+ Campaigns, see Upgraded Smart+ Campaign.
When campaign_automation_type is UPGRADED_SMART_PLUS_CREATIVE, the returned ad_id is the ID of a creative in the Upgraded Smart+ Ad.

ad_id_v2
	
string
	
Returned when metrics contains the ad_id_v2 metric in the request.

Ad ID v2.

The types of data you can get from this metric include:
The ad IDs of Manual Ads
The ad IDs of Smart+ Campaigns
The ad IDs of Upgraded Smart+ Ads

ad_text_list
	
string[]
	
Returned when the following conditions are met:
dimensions contains the dimension ad_id_v2 and ad_id_v2 is an Upgraded Smart+ Ad.
metrics contains ad_text.
report_type is BASIC, AUDIENCE, or CATALOG.

A list of ad texts.

call_to_action_list
	
string[]
	
Returned when the following conditions are met:
dimensions contains the dimension ad_id_v2 and ad_id_v2 is an Upgraded Smart+ Ad.
metrics contains call_to_action.
report_type is BASIC or AUDIENCE.

A list of call-to-actions.

ad_profile_image_list
	
string[]
	
Returned when the following conditions are met:
dimensions contains the dimension ad_id_v2.
metrics contains ad_profile_image.
report_type is BASIC or AUDIENCE.

A list of ad level profile images.

ad_url_list
	
string[]
	
Returned when the following conditions are met:
dimensions contains the dimension ad_id_v2 and ad_id_v2 is an Upgraded Smart+ Ad.
metrics contains ad_url.
report_type is BASIC or AUDIENCE.

A list of ad level URLs.

image_mode_list
	
string[]
	
Returned when the following conditions are met:
dimensions contains the dimension ad_id_v2 and ad_id_v2 is an Upgraded Smart+ Ad.
metrics contains image_mode.
report_type is BASIC or AUDIENCE.

A list of formats.

image_info_list
	
string[]
	
Returned when the following conditions are met:
dimensions contains the dimension ad_id_v2 and ad_id_v2 is an Upgraded Smart+ Ad.
metrics contains image_info.
report_type is BASIC or AUDIENCE.

A list of images.

ad_display_name_list
	
string[]
	
Returned when the following conditions are met:
dimensions contains the dimension ad_id_v2 and ad_id_v2 is an Upgraded Smart+ Ad.
metrics contains ad_display_name.
report_type is BASIC or AUDIENCE.

A list of ad display names.

identity_type_list
	
string[]
	
Returned when the following conditions are met:
dimensions contains the dimension ad_id_v2 and ad_id_v2 is an Upgraded Smart+ Ad.
metrics contains identity_type.
report_type is BASIC or AUDIENCE.

A list of identity types.

profile_image_list
	
string[]
	
Returned when the following conditions are met:
dimensions contains the dimension ad_id_v2 and ad_id_v2 is an Upgraded Smart+ Ad.
metrics contains profile_image.
report_type is BASIC or AUDIENCE.

A list of profile images.

page_info
	
object
	
Pagination information.

page
	
number
	
Current page number.

page_size
	
number
	
Page size.

total_number
	
number
	
Total number of results.

total_page
	
number
	
Total pages of results.
Example
Retrieving the ad (asset group) level data of Upgraded Smart+ Ads in a basic report
{ "code": 0, "message": "OK", "request_id": "{{request_id}}", "data": { "page_info": { "page": 1, "page_size": 1000, "total_page": 1, "total_number": 2 }, "list": [ { "dimensions": { // "ad_id_v2" returns ad level data "ad_id_v2": "{{ad_id_v2}}", "stat_time_day": "2025-12-03 00:00:00" }, "metrics": { // ad ID "ad_id_v2": "{{ad_id_v2}}", // ad name "ad_name": "{{ad_name}}", "impressions": "1079", "spend": "14.68", "campaign_automation_type": "UPGRADED_SMART_PLUS" } }, { "dimensions": { "ad_id_v2": "{{ad_id_v2}}", "stat_time_day": "2025-12-03 00:00:00" }, "metrics": { "ad_id_v2": "{{ad_id_v2}}", "ad_name": "{{ad_name}}", "impressions": "52", "spend": "0.70", "campaign_automation_type": "UPGRADED_SMART_PLUS" } } ] } }
Retrieving the creative level data of Upgraded Smart+ Ads in a basic report
{ "code": 0, "message": "OK", "request_id": "{{request_id}}", "data": { "page_info": { "page": 1, "page_size": 1000, "total_page": 1, "total_number": 3 }, "list": [ { "dimensions": { // "ad_id" returns creative level data "ad_id": "{{ad_id}}", "stat_time_day": "2025-12-03 00:00:00" }, "metrics": { // creative ID "ad_id": "{{ad_id}}", // creative name "ad_name": "{{ad_name}}", "impressions": "513", "spend": "7.97", "campaign_automation_type": "UPGRADED_SMART_PLUS_CREATIVE" } }, { "dimensions": { "ad_id": "{{ad_id}}", "stat_time_day": "2025-12-03 00:00:00" }, "metrics": { "ad_id": "{{ad_id}}", "ad_name": "{{ad_name}}", "impressions": "37", "spend": "0.58", "campaign_automation_type": "UPGRADED_SMART_PLUS_CREATIVE" } }, { "dimensions": { "ad_id": "{{ad_id}}", "stat_time_day": "2025-12-03 00:00:00" }, "metrics": { "ad_id": "{{ad_id}}", "ad_name": "{{ad_name}}", "impressions": "10", "spend": "0.08", "campaign_automation_type": "UPGRADED_SMART_PLUS_CREATIVE" } } ] } }
Filtering by Upgraded Smart+ Ad (Asset Group) IDs through ad_id_v2
{ "code": 0, "message": "OK", "request_id": "{{request_id}}", "data": { "page_info": { "page": 1, "page_size": 2, "total_number": 2, "total_page": 1 }, "list": [ { "dimensions": { "ad_id_v2": "{{ad_id_v2}}" }, "metrics": { "spend": "0.00", "ad_id_v2": "{{ad_id_v2}}" } }, { "dimensions": { "ad_id_v2": "{{ad_id_v2}}" }, "metrics": { "spend": "186.78", "ad_id_v2": "{{ad_id_v2}}" } } ] } }
Was the information helpful?
Yes
No