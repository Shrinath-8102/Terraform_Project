# Shraddha Mart

A grocery store website deployed on AWS using Terraform, with user login powered by Amazon Cognito and automated deployment using GitHub Actions.



## Features

- Static website hosted on Amazon S3
- User sign-up and login with Amazon Cognito
- Infrastructure created and managed with Terraform
- Automatic deployment on every push to GitHub using GitHub Actions

## Tech Stack

- **Cloud:** AWS (S3, Cognito, IAM)
- **Infrastructure as Code:** Terraform
- **CI/CD:** GitHub Actions
- **Frontend:** HTML, CSS, JavaScript

## Why I Built This

I built Shraddha Mart to practice deploying a real website on AWS
instead of just running it on my laptop. I wanted to learn how
login works in a real app, so I used Amazon Cognito instead of
making my own login system.

The hardest part was setting up Cognito properly and making
GitHub Actions deploy to S3 automatically. Now whenever I push
code, the live website updates on its own.

## How Deployment Works

1. Code is pushed to the `master` branch on GitHub
2. GitHub Actions workflow gets triggered
3. AWS credentials are loaded securely from GitHub Secrets
4. The updated `index.html` is uploaded to the S3 bucket
5. The live website is updated automatically

## Project Structure

```
app/          Website code (index.html)
terraform/    Terraform files for AWS infrastructure
.github/      GitHub Actions workflow for auto deployment
screenshots/  Project screenshots
```

## Infrastructure Setup

```bash
cd terraform
terraform init
terraform plan
terraform apply
```

## Screenshots

### Website

![Home Page](screenshots/home.png)

### Login with Amazon Cognito

![Login Page](screenshots/login.png)

### CI/CD with GitHub Actions

![GitHub Actions](screenshots/actions.png)

### Amazon Cognito User Pool

![Cognito](screenshots/cognito.png)

### Amazon S3 Bucket

![S3 Bucket](screenshots/S3.png)
