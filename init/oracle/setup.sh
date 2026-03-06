#!/bin/bash
# This script runs as part of Oracle XE startup scripts.
# It creates the trino user and seeds the departments table.

sqlplus -s sys/oracle@//localhost:1521/XEPDB1 as sysdba <<'EOF'
CREATE USER trino IDENTIFIED BY trino;
GRANT CONNECT, RESOURCE TO trino;
GRANT UNLIMITED TABLESPACE TO trino;
EOF

sqlplus -s trino/trino@//localhost:1521/XEPDB1 <<'EOF'
@/opt/oracle/scripts/startup/init.sql
EOF
