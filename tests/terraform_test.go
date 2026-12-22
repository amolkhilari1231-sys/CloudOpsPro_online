package test

import (
    "testing"

    "github.com/gruntwork-io/terratest/modules/terraform"
    "github.com/stretchr/testify/assert"
)

func TestTerraformOutput(t *testing.T) {

    terraformOptions := &terraform.Options{
        TerraformDir: "../",
        NoColor:      true,
    }

    defer terraform.Destroy(t, terraformOptions)

    terraform.InitAndApply(t, terraformOptions)

    output := terraform.Output(
        t,
        terraformOptions,
        "environment",
    )

    assert.Equal(t, "dev", output)
}