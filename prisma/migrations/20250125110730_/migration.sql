/*
  Warnings:

  - You are about to drop the column `name` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "name";

-- CreateTable
CREATE TABLE "UserRequest" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "promptText" TEXT NOT NULL,
    "externalEmailId" INTEGER,

    CONSTRAINT "UserRequest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VehicleRecommendation" (
    "id" SERIAL NOT NULL,
    "userRequestId" INTEGER NOT NULL,
    "resultJson" JSONB NOT NULL,
    "createdOn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VehicleRecommendation_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "UserRequest" ADD CONSTRAINT "UserRequest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VehicleRecommendation" ADD CONSTRAINT "VehicleRecommendation_userRequestId_fkey" FOREIGN KEY ("userRequestId") REFERENCES "UserRequest"("id") ON DELETE CASCADE ON UPDATE CASCADE;
