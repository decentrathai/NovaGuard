# NovaGuard - Privacy-Preserving Multimodal AI Agent

**Hackathon:** Amazon Nova Hackathon 2026 ($40K Prize Pool)  
**Team:** Alex Tolmach (@decentrathai)  
**Built:** February 2026  
**Deadline:** ~March 17, 2026

## 🔐 Concept

NovaGuard is a privacy-first multimodal AI assistant that processes sensitive documents, images, and data without storing anything. Built on Amazon Nova via AWS Bedrock, it delivers enterprise-grade AI capabilities with zero data retention - perfect for medical, financial, and legal use cases.

## 🎯 Problem It Solves

Traditional AI services (OpenAI, Google, Anthropic) retain your data for training and compliance. NovaGuard uses AWS Bedrock's **ephemeral processing architecture** to ensure:

- **Medical records** - Analyze health documents without HIPAA violations
- **Financial docs** - Process invoices/contracts without data retention
- **Private photos** - Get AI insights without permanent cloud storage
- **Legal documents** - Review contracts with true confidentiality

## 🏆 Amazon Nova Features Showcased

✅ **Amazon Nova Pro (amazon.nova-pro-v1:0):**
- Multimodal vision + text understanding in a single model
- Processes images and generates insights simultaneously
- No need for separate vision/chat model orchestration

✅ **Privacy-First Architecture:**
- AWS Bedrock's ephemeral processing (no data retention)
- In-memory image handling (never touches disk)
- Perfect for HIPAA/GDPR compliance scenarios

✅ **Real-World Impact:**
- Solves actual enterprise compliance problems
- Demonstrates Amazon Nova's enterprise readiness
- Showcases AWS security posture

## 🛠️ Tech Stack

- **Backend:** Node.js/Express
- **AI Provider:** Amazon Nova via AWS Bedrock
- **SDK:** `@aws-sdk/client-bedrock-runtime`
- **Model:** `amazon.nova-pro-v1:0` (multimodal vision + chat)
- **Architecture:** Zero-retention, in-memory processing

## 🚀 Core Features

### 1. Ephemeral Document Analysis
Upload sensitive documents (medical records, contracts, invoices) and get AI analysis without storage:
- Vision model extracts text and context from images
- LLM analyzes and summarizes key information
- Results delivered, original immediately discarded from memory

### 2. Private Image Understanding
Analyze photos, screenshots, diagrams without cloud retention:
- Amazon Nova's vision capabilities process images in real-time
- Zero image storage on servers
- Perfect for sensitive visual data (medical scans, financial charts)

### 3. Multimodal Pipeline
Single model handles vision + text reasoning:
- Upload image → Nova analyzes visual + textual content
- Generate summary → Nova creates concise insights
- All in one unified Amazon Nova Pro call

### 4. AWS Security Integration
Built on enterprise-grade AWS infrastructure:
- IAM role-based access control
- AWS Bedrock's compliance certifications
- Regional deployment options for data residency

## 📊 Use Cases

| Use Case | Why NovaGuard? | Traditional AI Risk |
|----------|----------------|---------------------|
| Medical Record Analysis | HIPAA-safe, zero retention | PHI retained for training |
| Financial Document OCR | Compliant with regulations | Data stored indefinitely |
| Legal Contract Review | Confidentiality guaranteed | Third-party access risks |
| Private Photo Analysis | No cloud storage | Images analyzed & stored |
| Sensitive Text Processing | Ephemeral processing | Text retained for compliance |

## 🎥 Demo Flow

1. **Upload a prescription image or medical document**
2. Amazon Nova vision analyzes → extracts medication, dosage, instructions
3. Amazon Nova reasoning summarizes in plain language
4. **Original image never stored** - true privacy guarantee
5. Results delivered, all data immediately garbage collected

## 💡 Why This Showcases Amazon Nova

1. **Multimodal Unity:** Single Nova model handles vision + reasoning (vs. OpenAI's separate GPT-4V + GPT-4)
2. **Enterprise Privacy:** Built-in Bedrock compliance features (HIPAA, SOC 2, ISO)
3. **Real Business Value:** Solves actual problems enterprises face with other AI providers
4. **AWS Ecosystem:** Shows how Nova integrates with broader AWS services
5. **Production Ready:** Demonstrates enterprise deployment patterns

## 📦 Project Structure

```
/hackathons/amazon-nova/
├── README.md (this file)
├── DEVPOST_SUBMISSION.md (hackathon submission details)
├── server.js (Express API with Bedrock integration)
├── package.json (dependencies including AWS SDK)
├── .env (AWS credentials - REPLACE_ME placeholders)
├── .env.example (template for configuration)
└── public/
    └── index.html (Web UI with NovaGuard branding)
```

## 🔧 Setup Instructions

### Prerequisites
- Node.js 18+ installed
- AWS account with Bedrock access
- Amazon Nova model enabled in your AWS region

### Installation

1. **Clone/navigate to the project:**
```bash
cd /home/moltbot/clawd/hackathons/amazon-nova
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure AWS credentials:**
Edit `.env` file and replace placeholders:
```env
AWS_ACCESS_KEY_ID=your_actual_access_key
AWS_SECRET_ACCESS_KEY=your_actual_secret_key
AWS_REGION=us-east-1  # or your preferred region
```

4. **Start the server:**
```bash
npm start
```

5. **Open in browser:**
```
http://localhost:3000
```

### AWS Bedrock Setup

1. **Enable Amazon Nova in AWS Console:**
   - Go to AWS Bedrock console
   - Request access to Amazon Nova models
   - Ensure `amazon.nova-pro-v1:0` is available in your region

2. **Create IAM credentials:**
   - Create IAM user with Bedrock permissions
   - Attach policy: `AmazonBedrockFullAccess` (or custom policy)
   - Generate access key + secret

3. **Test model access:**
```bash
aws bedrock-runtime invoke-model \
  --model-id amazon.nova-pro-v1:0 \
  --region us-east-1
```

## 🏅 Hackathon Submission Highlights

- **Innovation:** Privacy-preserving multimodal AI for sensitive data
- **Technical Excellence:** Clean Bedrock integration with proper error handling
- **Real-World Impact:** Solves HIPAA/GDPR compliance challenges
- **Amazon Nova Showcase:** Demonstrates multimodal capabilities uniquely
- **Production Readiness:** Enterprise-grade architecture with AWS security

## 🔗 Links

- **GitHub:** TBD (local build for hackathon)
- **Demo Video:** TBD
- **Devpost:** TBD

## 📜 License

MIT - Built for Amazon Nova Hackathon 2026

---

**Prize Focus:** $40K prize pool, deadline ~March 17, 2026  
**Key Differentiator:** Privacy-first multimodal AI that enterprises can actually deploy for sensitive data
